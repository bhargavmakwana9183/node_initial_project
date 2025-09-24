'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('simulator_details', 'jp_description', {
      type: Sequelize.DataTypes.TEXT
    });
    await queryInterface.renameColumn('simulator_details', 'discriptions', 'en_description');
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('simulator_details', 'jp_description');
    await queryInterface.renameColumn('simulator_details', 'en_description', 'discriptions');
  }
};
