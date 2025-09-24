'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('pricing_details', 'name', {
            type: Sequelize.STRING,
            allowNull: true,
        });
        await queryInterface.addColumn('pricing_details', 'product_id', {
            type: Sequelize.STRING,
            allowNull: true,
        });
        await queryInterface.addColumn('pricing_details', 'price_id', {
            type: Sequelize.STRING,
            allowNull: true,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('pricing_details', 'name');
        await queryInterface.removeColumn('pricing_details', 'product_id');
        await queryInterface.removeColumn('pricing_details', 'price_id');
    },
};
