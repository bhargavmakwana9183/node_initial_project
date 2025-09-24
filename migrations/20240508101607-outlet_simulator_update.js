'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('outlet_details', 'simulators', {
            type: Sequelize.JSONB,
            allowNull: true,
        });
        await queryInterface.addColumn('outlet_details', 'is_edited', {
            type: Sequelize.BOOLEAN,
            allowNull: true,
            defaultValue: false,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('outlet_details', 'simulators');
        await queryInterface.removeColumn('outlet_details', 'is_edited');
    },
};
