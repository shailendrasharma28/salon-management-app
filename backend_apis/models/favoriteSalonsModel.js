const { Model, DataTypes } = require("sequelize");
const sequelize = require("../../config/db-connection");

class FavoriteSalon extends Model{};
FavoriteSalon.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "users",
            key: "id"
        }
    },
    salon_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "salons",
            key: "id"
        }
    },
}, {
    sequelize,
    modelName: "FavoriteSalon",
    tableName: "favorite_salons",
    timestamps: true
});

module.exports = FavoriteSalon;