const sequelize = require("../../../db");
const { DataTypes } = require("sequelize");
const { User } = require("../models");

const Token = sequelize.define("Token", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  refreshToken: { type: DataTypes.STRING, unique: true },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: User, key: "id" },
  },
});

module.exports = Token;
