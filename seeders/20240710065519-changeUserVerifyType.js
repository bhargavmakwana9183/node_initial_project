'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
        UPDATE "user_details" SET is_verified = true
    `);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      UPDATE "user_details" SET is_verified = false
  `);
  }
};
