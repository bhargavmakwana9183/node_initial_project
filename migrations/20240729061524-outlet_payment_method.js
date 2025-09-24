'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn(
            'outlet_details',
            'accept_payment_method',
            {
                type: Sequelize.DataTypes.INTEGER,
                defaultValue: 1,
                comment: '0 is for offline , 1 is for online, 2 is Both',
            },
        );
        await queryInterface.addColumn('outlet_details', 'billing_date', {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
        });
        await queryInterface.addColumn('outlet_details', 'is_billingday', {
            type: Sequelize.DataTypes.BOOLEAN,
            defaultValue: false,
        });
        await queryInterface.addColumn('outlet_details', 'is_sportsclub', {
            type: Sequelize.DataTypes.BOOLEAN,
            defaultValue: false,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn(
            'outlet_details',
            'accept_payment_method',
        );
        await queryInterface.removeColumn('outlet_details', 'billing_date');
        await queryInterface.removeColumn('outlet_details', 'is_billingday');
        await queryInterface.removeColumn('outlet_details', 'is_sportsclub');
    },
};
