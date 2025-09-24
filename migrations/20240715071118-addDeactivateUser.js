'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('user_details', 'is_active', {
      type: Sequelize.DataTypes.BOOLEAN,
      defaultValue: true
    });
    await queryInterface.removeConstraint('user_details', 'user_details_email_key');
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('user_details', 'is_active');
    await queryInterface.addConstraint('user_details', {
      fields: ['email'],
      type: 'unique',
      name: 'user_details_email_key'
    });
  }
};
