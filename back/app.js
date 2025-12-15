const express = require('express');
const cors = require('cors');
const sequelize = require('./database');
require('dotenv').config();

// Controllers
const authController = require('./controllers/authController');
const topicsController = require('./controllers/topicsController');
const questionsController = require('./controllers/questionsController');
const answersController = require('./controllers/answersController');

// Middleware
const auth = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3004;

app.use(cors({ origin: '*', methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

sequelize.sync().then(() => { console.log('Database synchronized'); });

app.get('/', (req, res) => {
  res.json({
    message: 'Viktorina API',
    endpoints: {
      auth: { register: 'POST /auth/register', login: 'POST /auth/login', refresh: 'POST /auth/refresh', logout: 'POST /auth/logout (auth)' },
      topics: 'GET /topics, GET /topics/:id, POST /topics (auth), PUT /topics/:id (auth), DELETE /topics/:id (auth)',
      questions: 'GET /questions, GET /questions/:id, POST /questions (auth), PUT /questions/:id (auth), DELETE /questions/:id (auth)',
      answers: 'POST /answers (auth), GET /answers/my (auth), GET /topics/:id/results',
    },
  });
});

// Auth
app.post('/auth/register', authController.register);
app.post('/auth/login', authController.login);
app.post('/auth/refresh', authController.refresh);
app.post('/auth/logout', auth, authController.logout);

// Topics
app.get('/topics', topicsController.getAllTopics);
app.get('/topics/:id', topicsController.getTopicById);
app.post('/topics', auth, topicsController.createTopic);
app.put('/topics/:id', auth, topicsController.updateTopic);
app.delete('/topics/:id', auth, topicsController.deleteTopic);

// Questions
app.get('/questions', questionsController.getAllQuestions);
app.get('/questions/:id', questionsController.getQuestionById);
app.post('/questions', auth, questionsController.createQuestion);
app.put('/questions/:id', auth, questionsController.updateQuestion);
app.delete('/questions/:id', auth, questionsController.deleteQuestion);

// Answers
app.post('/answers', auth, answersController.submitAnswer);
app.get('/answers/my', auth, answersController.getMyAnswers);
app.get('/topics/:id/results', answersController.getTopicResults);

app.listen(PORT, () => { console.log(`🧠 Viktorina API is running on http://localhost:${PORT}`); });
