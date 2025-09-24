'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('user_details', 'firebase_token', {
            type: Sequelize.TEXT,
            allowNull: true,
        });
        await queryInterface.addColumn('user_details', 'cancel_subscription', {
            type: Sequelize.BOOLEAN,
            allowNull: true,
            defaultValue: false,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('user_details', 'firebase_token');
        await queryInterface.removeColumn(
            'user_details',
            'cancel_subscription',
        );
    },
};
