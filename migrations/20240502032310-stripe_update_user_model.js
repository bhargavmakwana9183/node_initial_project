'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('user_details', 'customer_id', {
            type: Sequelize.STRING,
            allowNull: true,
        });
        await queryInterface.addColumn('user_details', 'subscription_id', {
            type: Sequelize.STRING,
            allowNull: true,
        });
        await queryInterface.addColumn('user_details', 'package_id', {
            type: Sequelize.UUID,
            allowNull: true,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('user_details', 'customer_id');
        await queryInterface.removeColumn('user_details', 'subscription_id');
        await queryInterface.removeColumn('user_details', 'package_id');
    },
};
