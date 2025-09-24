'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('simulator_details', 'type', {
      type: Sequelize.DataTypes.UUID,
      references: {
        model: 'simulatorsTypes_details',
        key: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'NO ACTION'
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('simulator_details', 'type');
  }
};