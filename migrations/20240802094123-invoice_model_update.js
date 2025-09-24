'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn(
            'invoice_details',
            'stripe_payment_method',
            {
                type: Sequelize.DataTypes.TEXT,
                allowNull: true,
            },
        );
        await queryInterface.addColumn(
            'invoice_details',
            'payment_method_date',
            {
                type: Sequelize.DataTypes.DATEONLY,
                allowNull: true,
            },
        );
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn(
            'invoice_details',
            'stripe_payment_method',
        );
        await queryInterface.removeColumn(
            'invoice_details',
            'payment_method_date',
        );
    },
};
