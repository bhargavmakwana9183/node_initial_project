'use strict';

const { STRING } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('outlet_details', 'additional_images', {
            type: Sequelize.ARRAY(Sequelize.STRING),
            allowNull: true,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn(
            'outlet_details',
            'additional_images',
        );
    },
};
