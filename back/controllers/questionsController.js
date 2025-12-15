const Question = require('../models/Question');
const Topic = require('../models/Topic');

exports.getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.findAll({ include: [{ model: Topic, as: 'topic' }] });
    res.json(questions.map(q => ({ ...q.toJSON(), options: JSON.parse(q.options) })));
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getQuestionById = async (req, res) => {
  try {
    const q = await Question.findByPk(req.params.id, { include: [{ model: Topic, as: 'topic' }] });
    if (!q) return res.status(404).json({ error: 'Question not found' });
    const data = q.toJSON(); data.options = JSON.parse(q.options);
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.createQuestion = async (req, res) => {
  try {
    const { text, options, correctAnswer, topicId } = req.body;
    if (!text || !options || !correctAnswer || !topicId) return res.status(400).json({ error: 'text, options, correctAnswer, topicId are required' });
    const q = await Question.create({ text, options: JSON.stringify(options), correctAnswer, topicId });
    const created = await Question.findByPk(q.id, { include: [{ model: Topic, as: 'topic' }] });
    await Topic.increment('questionsCount', { by: 1, where: { id: topicId } });
    const data = created.toJSON(); data.options = JSON.parse(created.options);
    res.status(201).json(data);
  } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.updateQuestion = async (req, res) => {
  try {
    const q = await Question.findByPk(req.params.id);
    if (!q) return res.status(404).json({ error: 'Question not found' });
    const payload = { ...req.body };
    if (payload.options) payload.options = JSON.stringify(payload.options);
    await q.update(payload);
    const updated = await Question.findByPk(q.id, { include: [{ model: Topic, as: 'topic' }] });
    const data = updated.toJSON(); data.options = JSON.parse(updated.options);
    res.json(data);
  } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.deleteQuestion = async (req, res) => {
  try {
    const q = await Question.findByPk(req.params.id);
    if (!q) return res.status(404).json({ error: 'Question not found' });
    const topicId = q.topicId;
    await q.destroy();
    await Topic.increment('questionsCount', { by: -1, where: { id: topicId } });
    res.json({ message: 'Question deleted successfully' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
