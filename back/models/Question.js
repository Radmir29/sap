const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Topic = require('./Topic');

const Question = sequelize.define('Question', {
  text: { type: DataTypes.TEXT, allowNull: false },
  options: { type: DataTypes.TEXT, allowNull: false }, // JSON.stringify([...])
  correctAnswer: { type: DataTypes.STRING, allowNull: false }, // store option value or key
  topicId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Topics', key: 'id' } },
});

Question.belongsTo(Topic, { foreignKey: 'topicId', as: 'topic' });
Topic.hasMany(Question, { foreignKey: 'topicId', as: 'questions' });

module.exports = Question;
