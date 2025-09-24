'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('blog_details', 'blog_content', {
      type: Sequelize.DataTypes.ARRAY(Sequelize.DataTypes.JSON)
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('blog_details', 'blog_content');
  }
};
