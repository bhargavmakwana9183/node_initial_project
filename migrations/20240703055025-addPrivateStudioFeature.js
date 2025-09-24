'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('outlet_details', 'is_private', {
      type: Sequelize.DataTypes.BOOLEAN,
      defaultValue: false
    });
    await queryInterface.addColumn('outlet_details', 'allowed_user', {
      type: Sequelize.DataTypes.ARRAY(Sequelize.DataTypes.TEXT)
    });
    await queryInterface.addColumn('invoice_details', 'payment_type', {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
      comment: "0 is for No Payment, 1 is for online 2 Is for offline"
    });
    await queryInterface.addColumn('user_details', 'payment_type', {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
      comment: "0 is for No Payment, 1 is for online 2 Is for offline"
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('outlet_details', 'is_private');
    await queryInterface.removeColumn('outlet_details', 'allowed_user');
    await queryInterface.removeColumn('invoice_details', 'payment_type');
    await queryInterface.removeColumn('user_details', 'isPaymentOffline');
  }
};
