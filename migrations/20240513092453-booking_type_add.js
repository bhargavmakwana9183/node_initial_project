'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('booking_details', 'booking_type', {
            type: Sequelize.ENUM,
            values: ['0', '1'],
            allowNull: true,
            defaultValue: '0',
        });
        await queryInterface.addColumn('invoice_details', 'package_type', {
            type: Sequelize.STRING,
            allowNull: true,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('invoice_details', 'package_type');
        await queryInterface.removeColumn('booking_details', 'booking_type');
    },
};
