const { Model, DataTypes } = require("sequelize");
const sequelize = require("../../config/db-connection");

class TeamMember extends Model {}
TeamMember.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    salon_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "salons",
        key: "id",
      },
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    role: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "TeamMember",
    tableName: "team_members",
    timestamps: true,
  }
);

module.exports = TeamMember;
