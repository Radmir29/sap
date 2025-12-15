# Viktorina (Quiz) REST API

API для викторины с темами, вопросами и ответами пользователей. Express + Sequelize + SQLite + JWT.

## 🚀 Установка и запуск

```bash
npm install
node migrations/migrate.js
node seeders/seed.js
npm start
```

Сервер: http://localhost:3004

## 📚 Эндпоинты

### Auth
- POST `/auth/register` — регистрация
- POST `/auth/login` — вход, выдает `accessToken`, `refreshToken`
- POST `/auth/refresh` — обновление access токена
- POST `/auth/logout` — выход (auth)

JWT в заголовке:
```
Authorization: Bearer <accessToken>
```

### Topics
- GET `/topics` — список тем
- GET `/topics/:id` — тема с вопросами
- POST `/topics` — создать тему (auth)
- PUT `/topics/:id` — обновить тему (auth)
- DELETE `/topics/:id` — удалить тему (auth)

### Questions
- GET `/questions` — все вопросы (с темой), `options` как массив
- GET `/questions/:id` — вопрос по id
- POST `/questions` — создать вопрос (auth)
  ```json
  {
    "text": "What is 2+2?",
    "options": ["3", "4", "5", "6"],
    "correctAnswer": "4",
    "topicId": 1
  }
  ```
- PUT `/questions/:id` — обновить вопрос (auth)
- DELETE `/questions/:id` — удалить вопрос (auth)

### Answers
- POST `/answers` — отправить ответ (auth)
  ```json
  { "questionId": 1, "selectedAnswer": "4" }
  ```
  Ответ:
  ```json
  { "questionId": 1, "selectedAnswer": "4", "isCorrect": true }
  ```
- GET `/answers/my` — мои ответы (auth)
- GET `/topics/:id/results` — агрегированная статистика по теме `{ topicId, totalQuestions, answers, correct, wrong }`

## 🗄️ Схема БД
- Users — пользователи
- Topics — темы викторины (`name`, `description`, `questionsCount`)
- Questions — вопросы (`text`, `options` JSON, `correctAnswer`, `topicId`)
- UserAnswers — ответы пользователей (`userId`, `questionId`, `selectedAnswer`, `isCorrect`)

## 💡 Заметки
- Поле `options` хранится как JSON-строка, контроллеры отдают/принимают массив.
- `questionsCount` автоматически считается при добавлении/удалении вопросов.
