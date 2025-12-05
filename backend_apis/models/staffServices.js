const { Model, DataTypes } = require("sequelize");
const sequelize = require("../../config/db-connection");

class StaffServices extends Model{};
StaffServices.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    team_member_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "team_members",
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
    }
}, {
    sequelize,
    modelName: "StaffServices",
    tableName: "staff_services",
    timestamps: true
});

module.exports = StaffServices;