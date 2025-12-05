const { Model, DataTypes, TIME } = require("sequelize");
const sequelize = require("../../config/db-connection");

class Appointments extends Model{};
Appointments.init({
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
    customer_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "users",
            key: "id"
        }
    },
    service_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "services",
            key: "id"
        }
    },
    status: {
        type: DataTypes.ENUM("pending", "upcoming", "completed", "cancelled"),
        defaultValue: "pending"
    },
    appointment_date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    appointment_time: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    sequelize,
    modelName: "Appointments",
    tableName: "appointments",
    timestamps: true
});

module.exports = Appointments;