import { db } from '../../model';
import dotenv from 'dotenv';
dotenv.config();
import {
    ERRORTYPES,
    MODEL,
    NotificationTypes,
    RES_STATUS,
    RES_TYPES,
    ROLES,
} from '../../constant';
import { AppError, SendNotificationEmail, sendResponse } from '../../utils';
import { TokenController } from '../../config/passport.jwt';
import * as jwt from 'jsonwebtoken';
import { generateRandomNumber } from '../../utils/random.string';
import sequelize from 'sequelize';
import { Op } from 'sequelize';

class AuthController {
    async login(req, res, next) {
        try {
            const {
                body: {
                    data: { email, password },
                },
            } = req;
            const result = await db[MODEL.USER].findOne({
                where: {
                    email,
                    role: ROLES.USER,
                },
            });

            if (result?.is_verified === false) {
                return next(
                    new AppError(
                        RES_TYPES.VERIFIED_FAILED,
                        ERRORTYPES.CONFLICT,
                    ),
                );
            }

            if (result?.is_active === false) {
                return next(
                    new AppError(
                        RES_TYPES.DEACTIVATE_USER,
                        ERRORTYPES.CONFLICT,
                    ),
                );
            }

            if (result && result.authenticate(password)) {
                const payload = {
                    id: result.id,
                    Email: result.email,
                    phone: result.phone,
                };
                const token = await TokenController.createToken(payload, next);
                await db[MODEL.USER].update(
                    { firebase_token: req.body.data.firebase_token },
                    { where: { id: result.id } },
                );
                return sendResponse(res, req, {
                    success: true,
                    data: {
                        token: token,
                        id: result.id,
                        email: result.email,
                        first_name: result.first_name,
                        last_name: result.last_name,
                        phone: result.phone,
                    },
                    message: res.__('common').login,
                });
            } else {
                return next(
                    new AppError(RES_TYPES.AUTH_FAIL, ERRORTYPES.UNAUTHORIZED),
                );
            }
        } catch (error) {
            return next(error);
        }
    }

    async verify_user(req, res, next) {
        try {
            const { token } = req.query;
            const data = jwt.verify(token, process.env.JWT_SECERET);
            if (!data) {
                return next(
                    new AppError(
                        RES_TYPES.INTERNAL_SERVER_ERROR,
                        ERRORTYPES.INVALID_REQUEST,
                    ),
                );
            }
            const userData = await db[MODEL.USER].findOne({
                where: { id: data['id'] },
            });
            if (userData) {
                await db[MODEL.USER].update(
                    {
                        is_verified: true,
                    },
                    {
                        where: { id: data['id'] },
                    },
                );

                return sendResponse(res, req, {
                    responseType: RES_STATUS.GET,
                    message: res.__('user').verify_success,
                });
            } else {
                return next(
                    new AppError(
                        RES_TYPES.INTERNAL_SERVER_ERROR,
                        ERRORTYPES.INVALID_REQUEST,
                    ),
                );
            }
        } catch (error) {
            console.log({ error });
            return next(error);
        }
    }

    async sign_up(req, res, next) {
        try {
            const { language } = req.query;
            const {
                body: {
                    data: { phone, email },
                },
            } = req;
            const exist_user = await db[MODEL.USER].findOne({
                where: sequelize.where(
                    sequelize.fn('LOWER', sequelize.col('email')),
                    email?.toLowerCase(),
                ),
            });

            if (exist_user?.is_verified === false) {
                const token = await TokenController.createToken(
                    {
                        id: exist_user.id,
                        email: exist_user.email,
                        phone: exist_user.phone,
                    },
                    next,
                );
                const sendmail = new SendNotificationEmail(
                    NotificationTypes.VERIFICATION_MAIL,
                    email,
                    {
                        token,
                        user:
                            exist_user.first_name + ' ' + exist_user.last_name,
                        language: req?.query?.language,
                    },
                );
                return sendResponse(res, req, {
                    responseType: RES_STATUS.CREATE,
                    data: {
                        token: token,
                        id: exist_user.id,
                        first_name: exist_user.first_name,
                        last_name: exist_user.last_name,
                        email: exist_user.email,
                        role: exist_user.role,
                        phone: exist_user.phone,
                    },
                    message: res.__('user').create,
                });
            }

            if (exist_user && exist_user?.is_verified === true) {
                return next(
                    new AppError(RES_TYPES.USER_EXISTS, ERRORTYPES.CONFLICT),
                );
            }
            req.body.data.role = ROLES.USER;
            req.body.data.member_id = generateRandomNumber(5);
            const create_user = await db[MODEL.USER].create(req.body.data);
            const token = await TokenController.createToken(
                {
                    id: create_user.id,
                    email: create_user.email,
                    phone: create_user.phone,
                },
                next,
            );
            await db[MODEL.USER].update(
                { firebase_token: req.body.data.firebase_token },
                { where: { id: create_user.id } },
            );
            const sendmail = new SendNotificationEmail(
                NotificationTypes.VERIFICATION_MAIL,
                email,
                {
                    token,
                    user: create_user.first_name + ' ' + create_user.last_name,
                },
            );
            return sendResponse(res, req, {
                responseType: RES_STATUS.CREATE,
                data: {
                    token: token,
                    id: create_user.id,
                    first_name: create_user.first_name,
                    last_name: create_user.last_name,
                    email: create_user.email,
                    role: create_user.role,
                    phone: create_user.phone,
                },
                message: res.__('user').create,
            });
        } catch (error) {
            return next(error);
        }
    }

    async admin_sign_up(req, res, next) {
        try {
            const {
                body: {
                    data: { email },
                },
            } = req;
            const exist_user = await db[MODEL.USER].findOne({
                where: { email },
            });
            if (exist_user) {
                return next(
                    new AppError(RES_TYPES.USER_EXISTS, ERRORTYPES.CONFLICT),
                );
            }
            req.body.data.role = ROLES.SUPER_ADMIN;
            const create_user = await db[MODEL.USER].create(req.body.data);
            const token = await TokenController.createToken(
                {
                    id: create_user.id,
                    email: create_user.email,
                    phone: create_user.phone,
                },
                next,
            );

            return sendResponse(res, req, {
                responseType: RES_STATUS.CREATE,
                data: {
                    token: token,
                    id: create_user.id,
                    first_name: create_user.first_name,
                    last_name: create_user.last_name,
                    email: create_user.email,
                    role: create_user.role,
                    phone: create_user.phone,
                },
                message: res.__('user').create,
            });
        } catch (error) {
            return next(error);
        }
    }

    async admin_login(req, res, next) {
        try {
            const {
                body: { email, password },
            } = req;
            const result = await db[MODEL.USER].findOne({
                where: { email },
            });
            if (result && result.authenticate(password)) {
                const payload = {
                    id: result.id,
                    email: result.email,
                    phone: result.phone,
                };
                const token = await TokenController.createToken(payload, next);
                return sendResponse(res, req, {
                    success: true,
                    data: {
                        token: token,
                        id: result.id,
                        role: result.role,
                        email: result.email,
                    },
                    message: res.__('common').login,
                });
            } else {
                return next(
                    new AppError(RES_TYPES.AUTH_FAIL, ERRORTYPES.UNAUTHORIZED),
                );
            }
        } catch (error) {
            return next(error);
        }
    }

    async forgot_password(req, res, next) {
        try {
            const {
                params: { email },
                query: { is_outlet_admin, language },
            } = req;
            let search_filter: { [key: string]: any } = { role: ROLES.USER };
            if (is_outlet_admin === '1') {
                search_filter = { role: ROLES.OUTLET_ADMIN };
            }
            const result = await db[MODEL.USER].findOne({
                where: { email, ...search_filter },
            });
            if (!result) {
                return next(
                    new AppError(
                        RES_TYPES.EMAIL_VALID,
                        ERRORTYPES.UNAUTHORIZED,
                    ),
                );
            }
            const generateOTP = () => {
                const otp = Math.floor(1000 + Math.random() * 9000);
                return otp.toString();
            };
            const otp = generateOTP();
            const [existingotp, created] = await db[MODEL.OTP].findOrCreate({
                where: { email: email },
                defaults: {
                    email: email,
                    otp: otp,
                },
            });
            if (!created) {
                const update_otp = await db[MODEL.OTP].update(
                    { otp: otp, is_verified: false },
                    { where: { email: email } },
                );
            }
            const sendmail = new SendNotificationEmail(
                NotificationTypes.FORGOT_PSW,
                email,
                {
                    otp,
                    language: language,
                },
            );
            return sendResponse(res, req, {
                responseType: RES_STATUS.GET,
                message: res.__('common').otp_send,
            });
        } catch (error) {
            return next(error);
        }
    }

    async verfiy_otp(req, res, next) {
        try {
            const {
                body: {
                    data: { email, otp },
                },
            } = req;
            const verify_otp = await db[MODEL.OTP].findOne({
                where: {
                    email,
                    otp,
                    is_verified: false,
                },
            });
            if (!verify_otp) {
                return next(
                    new AppError(RES_TYPES.WRONG_OTP, ERRORTYPES.UNAUTHORIZED),
                );
            }
            const token = await TokenController.createToken(
                { email: email, otp },
                next,
            );
            await db[MODEL.OTP].update(
                { is_verified: true },
                { where: { id: verify_otp.id } },
            );
            return sendResponse(res, req, {
                responseType: RES_STATUS.GET,
                data: token,
                message: res.__('common').otp_verified,
            });
        } catch (error) {
            return next(error);
        }
    }

    async change_password(req, res, next) {
        try {
            const {
                body: {
                    data: { password },
                },
            } = req;
            const token = req.headers.authorization;
            const decodedtoken = await TokenController.decodeToken(token);
            const check_user = await db[MODEL.OTP].findOne({
                where: {
                    email: decodedtoken['email'],
                    otp: decodedtoken['otp'],
                    is_verified: true,
                },
            });
            if (!check_user) {
                return next(
                    new AppError(RES_TYPES.WRONG_OTP, ERRORTYPES.UNAUTHORIZED),
                );
            }
            const update_password = await db[MODEL.USER].update(
                { password },
                { where: { email: decodedtoken['email'] } },
            );

            return sendResponse(res, req, {
                responseType: RES_STATUS.GET,
                message: res.__('common').update_password,
            });
        } catch (error) {
            return next(error);
        }
    }
}

export const authController = new AuthController();
