'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('timeconfig_details', 'outlet_id', {
            type: Sequelize.UUID,
            allowNull: true,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('timeconfig_details', 'outlet_id');
    },
};
