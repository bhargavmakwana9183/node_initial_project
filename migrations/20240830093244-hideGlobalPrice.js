'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('pricing_details', 'hide_from', {
      type: Sequelize.DataTypes.ARRAY(Sequelize.DataTypes.STRING),
      defaultValue: [],
      comment: "It store outlet id. and indicate that this global price disabled for those ids."
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('pricing_details', 'hide_from');
  }
};
