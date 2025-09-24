'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('blog_details', 'type', {
            type: Sequelize.ENUM,
            values: ['0', '1', '2'],
            allowNull: true,
            defaultValue: '0',
        });
        await queryInterface.addColumn('blog_details', 'is_trending', {
            type: Sequelize.BOOLEAN,
            allowNull: true,
            defaultValue: false,
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('blog_details', 'type');
        await queryInterface.removeColumn('blog_details', 'is_trending');
    },
};
