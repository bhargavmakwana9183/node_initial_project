'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        // await queryInterface.removeConstraint(
        //     'outlet_details',
        //     'outlet_details_city_id_fkey',
        // );
        // await queryInterface.removeConstraint(
        //     'outlet_details',
        //     'outlet_details_state_id_fkey',
        // );
        await queryInterface.dropTable('cities_details');
        await queryInterface.dropTable('state_details');
        await queryInterface.dropTable('country_details');
    },

    async down(queryInterface, Sequelize) {
        /**
         * Add reverting commands here.
         *
         * Example:
         * await queryInterface.dropTable('users');
         */
    },
};
