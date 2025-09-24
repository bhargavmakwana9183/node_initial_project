'use strict';

/** @type {import('sequelize-cli').Migration} */
const { v4 } = require('uuid')
module.exports = {
  async up(queryInterface, Sequelize) {
    const data = [
      {
        id: v4(),
        value: 'standard',
        label: 'Standard',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: v4(),
        value: 'premium',
        label: 'Premium',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    // Get existing values from the database
    const existingValues = await queryInterface.sequelize.query(
      'SELECT value FROM "simulatorsTypes_details" WHERE value IN (:values)',
      {
        type: Sequelize.QueryTypes.SELECT,
        replacements: { values: data.map(d => d.value) }
      }
    );

    // Extract the existing values into an array
    const existingValuesArray = existingValues.map(row => row.value);

    // Filter out existing values from the data array
    const filteredData = data.filter(item => !existingValuesArray.includes(item.value));

    // Insert only the filtered data
    if (filteredData.length > 0) {
      await queryInterface.bulkInsert('simulatorsTypes_details', filteredData, {});
    }
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('simulatorsTypes_details', null, {});
  }
};
