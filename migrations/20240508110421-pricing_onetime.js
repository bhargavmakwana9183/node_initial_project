'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('pricing_details', 'simulator_id', {
            type: Sequelize.UUID,
            allowNull: true,
        });
        await queryInterface.addColumn('pricing_details', 'is_global', {
            type: Sequelize.BOOLEAN,
            allowNull: true,
            defaultValue: true,
        });
        await queryInterface.addColumn('pricing_details', 'outlet_id', {
            type: Sequelize.UUID,
            allowNull: true,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('pricing_details', 'simulator_id');
        await queryInterface.removeColumn('pricing_details', 'is_global');
        await queryInterface.removeColumn('pricing_details', 'outlet_id');
    },
};
