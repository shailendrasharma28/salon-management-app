const { Model, DataTypes } = require("sequelize");
const sequelize = require("../../config/db-connection");

class WorkingHours extends Model{};
WorkingHours.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    salon_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "salons",
            key: "id"
        }
    },
    day: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    opening_time: {
        type: DataTypes.TIME,
        allowNull: true,
    },
    closing_time: {
        type: DataTypes.TIME,
        allowNull: true,
    },
    closed: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },
}, {
    sequelize,
    modelName: "WorkingHours",
    tableName: "working_hours",
    timestamps: true
});

module.exports = WorkingHours;