'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('user_details', 'sub_start_date', {
            type: Sequelize.DATE,
            allowNull: true,
        });
        await queryInterface.addColumn('user_details', 'sub_end_date', {
            type: Sequelize.DATE,
            allowNull: true,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('user_details', 'sub_start_date');
        await queryInterface.removeColumn('user_details', 'sub_end_date');
    },
};
