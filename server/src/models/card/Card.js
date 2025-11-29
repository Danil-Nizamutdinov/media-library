const sequelize = require("../../../db");
const { DataTypes } = require("sequelize");
const { User, Tab } = require("../models");

const Card = sequelize.define("Card", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  title: { type: DataTypes.STRING, allowNull: false },
  poster: { type: DataTypes.STRING, allowNull: true },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 10,
    },
  },
  description: { type: DataTypes.STRING, allowNull: true },
  totalParts: { type: DataTypes.INTEGER, allowNull: true },
  currentPart: { type: DataTypes.INTEGER, allowNull: true },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: User, key: "id" },
  },
  tabId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: { model: Tab, key: "id" },
  },
});

module.exports = Card;
