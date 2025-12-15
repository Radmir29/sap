const UserAnswer = require('../models/UserAnswer');
const Question = require('../models/Question');
const Topic = require('../models/Topic');

// POST /answers — отправить ответ на вопрос
exports.submitAnswer = async (req, res) => {
  try {
    const userId = req.user.id;
    const { questionId, selectedAnswer } = req.body;
    if (!questionId || typeof selectedAnswer === 'undefined') return res.status(400).json({ error: 'questionId and selectedAnswer are required' });

    const question = await Question.findByPk(questionId);
    if (!question) return res.status(404).json({ error: 'Question not found' });

    const isCorrect = String(selectedAnswer) === String(question.correctAnswer);

    const [answer, created] = await UserAnswer.findOrCreate({
      where: { userId, questionId },
      defaults: { userId, questionId, selectedAnswer, isCorrect },
    });

    if (!created) {
      await answer.update({ selectedAnswer, isCorrect });
    }

    res.status(created ? 201 : 200).json({
      questionId,
      selectedAnswer,
      isCorrect,
    });
  } catch (error) { res.status(400).json({ error: error.message }); }
};

// GET /answers/my — мои ответы
exports.getMyAnswers = async (req, res) => {
  try {
    const userId = req.user.id;
    const answers = await UserAnswer.findAll({
      where: { userId },
      include: [{ model: Question, as: 'question', include: [{ model: Topic, as: 'topic' }] }],
    });
    res.json(answers.map(a => ({
      id: a.id,
      questionId: a.questionId,
      selectedAnswer: a.selectedAnswer,
      isCorrect: a.isCorrect,
      question: { id: a.question.id, text: a.question.text, topic: a.question.topic },
    })));
  } catch (error) { res.status(500).json({ error: error.message }); }
};

// GET /topics/:id/results — агрегированная статистика по теме
exports.getTopicResults = async (req, res) => {
  try {
    const topicId = req.params.id;
    const questions = await Question.findAll({ where: { topicId } });
    const qIds = questions.map(q => q.id);
    const totalQuestions = qIds.length;
    if (!totalQuestions) return res.json({ topicId, totalQuestions: 0, correct: 0, wrong: 0 });

    const allAnswers = await UserAnswer.findAll({ where: { questionId: qIds } });
    const correct = allAnswers.filter(a => a.isCorrect).length;
    const wrong = allAnswers.length - correct;
    res.json({ topicId, totalQuestions, answers: allAnswers.length, correct, wrong });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
