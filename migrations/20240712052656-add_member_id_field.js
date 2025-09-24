'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('user_details', 'member_id', {
            type: Sequelize.DataTypes.STRING,
            allowNull: true,
        });
        await queryInterface.sequelize.query(`
            UPDATE user_details
            SET member_id = floor(random() * 90000 + 10000)
            WHERE member_id IS NULL;
        `);
        await queryInterface.addColumn('slots_details', 'holiday_id', {
            type: Sequelize.DataTypes.UUID,
            allowNull: true,
        });
        await queryInterface.addColumn('slots_details', 'weekend_id', {
            type: Sequelize.DataTypes.UUID,
            allowNull: true,
        });
        await queryInterface.addColumn('slots_details', 'slot_type', {
            type: Sequelize.DataTypes.ENUM,
            values: ['0', '1', '2'],
            defaultValue: '0',
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('user_details', 'member_id');
        await queryInterface.removeColumn('slots_details', 'holiday_id');
        await queryInterface.removeColumn('slots_details', 'weekend_id');
    },
};
