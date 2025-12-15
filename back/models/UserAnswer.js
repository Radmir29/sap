const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const User = require('./User');
const Question = require('./Question');

const UserAnswer = sequelize.define('UserAnswer', {
  userId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Users', key: 'id' } },
  questionId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Questions', key: 'id' } },
  selectedAnswer: { type: DataTypes.STRING, allowNull: false },
  isCorrect: { type: DataTypes.BOOLEAN, allowNull: false },
}, {
  indexes: [ { unique: true, fields: ['userId', 'questionId'] } ],
});

UserAnswer.belongsTo(User, { foreignKey: 'userId', as: 'user' });
UserAnswer.belongsTo(Question, { foreignKey: 'questionId', as: 'question' });

User.hasMany(UserAnswer, { foreignKey: 'userId', as: 'answers' });
Question.hasMany(UserAnswer, { foreignKey: 'questionId', as: 'answers' });

module.exports = UserAnswer;
