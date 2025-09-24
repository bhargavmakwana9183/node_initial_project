import BaseRoute from '../base.routes';
import { END_POINTS, ROLES } from '../../constant/index';
import { userController } from '../../controller/user';
import { checkPermission, paginationMiddleware } from '../../middleware';
import { updateUserValidqtion } from '../../validation';

class UserRoutes extends BaseRoute {
    async initializeRoutes() {
        this.router.put(
            END_POINTS.UPDATE_USER,
            // updateUserValidqtion,
            userController.update_user,
        );
        this.router.put(
            END_POINTS.CHANGE_PASSWORD_USER,
            userController.change_password,
        );
    }
}
export const userRoutes = new UserRoutes().router;
