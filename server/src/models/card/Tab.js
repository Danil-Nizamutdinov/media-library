const sequelize = require("../../../db");
const { DataTypes } = require("sequelize");
const { User } = require("../models");

const Tab = sequelize.define("Tab", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
  color: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: "#007bff",
    validate: {
      is: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
    },
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: User, key: "id" },
  },
});

module.exports = Tab;
