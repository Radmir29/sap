const sequelize = require('../database');
const Topic = require('../models/Topic');
const Question = require('../models/Question');

const topics = [
  { name: 'JavaScript', description: 'Basics of JS programming' },
  { name: 'History', description: 'World history facts' },
  { name: 'Science', description: 'General science questions' },
];

const questions = [
  // JavaScript
  { topic: 'JavaScript', text: 'Which keyword declares a constant in JS?', options: ['let', 'var', 'const', 'static'], correct: 'const' },
  { topic: 'JavaScript', text: 'What is the result of typeof null?', options: ['null', 'object', 'undefined', 'number'], correct: 'object' },
  { topic: 'JavaScript', text: 'Which array method creates a new array with results of calling a function?', options: ['forEach', 'map', 'filter', 'reduce'], correct: 'map' },
  // History
  { topic: 'History', text: 'In which year did World War II end?', options: ['1942', '1945', '1948', '1950'], correct: '1945' },
  { topic: 'History', text: 'Who was the first President of the United States?', options: ['George Washington', 'Abraham Lincoln', 'Thomas Jefferson', 'John Adams'], correct: 'George Washington' },
  { topic: 'History', text: 'Where did the Renaissance begin?', options: ['France', 'England', 'Italy', 'Germany'], correct: 'Italy' },
  // Science
  { topic: 'Science', text: 'What is H2O commonly known as?', options: ['Salt', 'Hydrogen', 'Oxygen', 'Water'], correct: 'Water' },
  { topic: 'Science', text: 'What planet is known as the Red Planet?', options: ['Mars', 'Jupiter', 'Venus', 'Mercury'], correct: 'Mars' },
  { topic: 'Science', text: 'What gas do plants absorb from the atmosphere?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Helium'], correct: 'Carbon Dioxide' },
];

async function seedDatabase() {
  try {
    await sequelize.sync({ force: true });
    console.log('✅ Database synchronized');

    const createdTopics = await Topic.bulkCreate(topics.map(t => ({ ...t, questionsCount: 0 })));
    const topicMap = {}; createdTopics.forEach(t => topicMap[t.name] = t.id);

    for (const q of questions) {
      await Question.create({
        text: q.text,
        options: JSON.stringify(q.options),
        correctAnswer: q.correct,
        topicId: topicMap[q.topic],
      });
      await Topic.increment('questionsCount', { by: 1, where: { id: topicMap[q.topic] } });
    }

    console.log(`✅ Created ${createdTopics.length} topics and ${questions.length} questions`);
    console.log('\n🎉 Database seeding completed successfully!');
    console.log('Users table is empty - use /auth/register to create users');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
