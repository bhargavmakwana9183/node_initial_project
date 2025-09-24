'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      UPDATE "user_details" SET payment_type = 1 WHERE subscription_id IS NOT NULL
    `);
    await queryInterface.sequelize.query(`
      UPDATE "invoice_details" SET payment_type = 1 WHERE subscription_id IS NOT NULL
    `);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
