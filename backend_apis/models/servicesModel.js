const { Model, DataTypes } = require("sequelize");
const sequelize = require("../../config/db-connection");

class Services extends Model{};
Services.init({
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
    service_name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    description: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    duration: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    prices: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    is_available: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    sequelize,
    modelName: "Services",
    tableName: "services",
    timestamps: true
});

module.exports = Services;