const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Topic = sequelize.define('Topic', {
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
  description: { type: DataTypes.TEXT, allowNull: true },
  questionsCount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
});

module.exports = Topic;
