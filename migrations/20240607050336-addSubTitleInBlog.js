'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('blog_details', 'sub_title', {
      type: Sequelize.DataTypes.TEXT,
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('blog_details', 'sub_title');
  }
};
