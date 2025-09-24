'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('user_details', 'drivers_id', {
      type: Sequelize.DataTypes.UUID,
      references: {
        model: 'golf_club_details',
        key: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'NO ACTION'
  });

    await queryInterface.addColumn('user_details', 'irons_id', {
      type: Sequelize.DataTypes.UUID,
      references: {
        model: 'golf_club_details',
        key: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'NO ACTION'
    });

    await queryInterface.addColumn('user_details', 'putters_id', {
      type: Sequelize.DataTypes.UUID,
      references: {
        model: 'golf_club_details',
        key: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'NO ACTION'
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('user_details', 'drivers_id');
    await queryInterface.removeColumn('user_details', 'irons_id');
    await queryInterface.removeColumn('user_details', 'putters_id');
  }
};
