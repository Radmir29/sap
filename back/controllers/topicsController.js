const Topic = require('../models/Topic');

exports.getAllTopics = async (req, res) => {
  try {
    const topics = await Topic.findAll();
    res.json(topics);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getTopicById = async (req, res) => {
  try {
    const topic = await Topic.findByPk(req.params.id, { include: [{ model: require('../models/Question'), as: 'questions' }] });
    if (!topic) return res.status(404).json({ error: 'Topic not found' });
    res.json(topic);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.createTopic = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    const topic = await Topic.create({ name, description, questionsCount: 0 });
    res.status(201).json(topic);
  } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.updateTopic = async (req, res) => {
  try {
    const topic = await Topic.findByPk(req.params.id);
    if (!topic) return res.status(404).json({ error: 'Topic not found' });
    await topic.update(req.body);
    res.json(topic);
  } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.deleteTopic = async (req, res) => {
  try {
    const topic = await Topic.findByPk(req.params.id);
    if (!topic) return res.status(404).json({ error: 'Topic not found' });
    await topic.destroy();
    res.json({ message: 'Topic deleted successfully' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
