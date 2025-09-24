'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Rename the existing column to a temporary column
    await queryInterface.renameColumn('blog_details', 'image', 'image_temp');

    // Add the new column with the JSONB type
    await queryInterface.addColumn('blog_details', 'image', {
      type: Sequelize.DataTypes.JSONB,
      allowNull: true,
      defaultValue: []
    });

    // Update the new JSONB column with data from the temporary column
    const records = await queryInterface.sequelize.query(
      `SELECT id, image_temp FROM "blog_details"`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    for (const record of records) {
      let value = record.image_temp;
      if (!value || value.trim() === '') {
        value = [];
      } else {
        value = [value];
      }

      await queryInterface.sequelize.query(
        `UPDATE "blog_details"
         SET "image" = :value::jsonb
         WHERE id = :id`,
        {
          replacements: { id: record.id, value: JSON.stringify(value) },
          type: Sequelize.QueryTypes.UPDATE
        }
      );
    }

    // Remove the temporary column
    await queryInterface.removeColumn('blog_details', 'image_temp');
  },

  down: async (queryInterface, Sequelize) => {
    // Reverse the migration
    await queryInterface.addColumn('blog_details', 'image_temp', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    });

    const records = await queryInterface.sequelize.query(
      `SELECT id, image FROM "blog_details"`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    for (const record of records) {
      await queryInterface.sequelize.query(
        `UPDATE "blog_details"
         SET "image_temp" = ("image"->>0)
         WHERE id = :id`,
        {
          replacements: { id: record.id },
          type: Sequelize.QueryTypes.UPDATE
        }
      );
    }

    await queryInterface.renameColumn('blog_details', 'image_temp', 'image');
    await queryInterface.removeColumn('blog_details', 'image_temp');
  }
};
