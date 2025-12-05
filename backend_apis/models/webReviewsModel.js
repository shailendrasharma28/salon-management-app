const { Model, DataTypes } = require("sequelize");
const sequelize = require("../../config/db-connection");

class WebReviews extends Model{};
WebReviews.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    review: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    name_of_reviewer: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
}, {
    sequelize,
    modelName: "WebReviews",
    tableName: "web_reviews",
    timestamps: true
});

module.exports = WebReviews;