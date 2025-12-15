const sequelize = require('../database');

async function createQuestionsTable() {
  await sequelize.query(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      options TEXT NOT NULL,
      correctAnswer VARCHAR(255) NOT NULL,
      topicId INTEGER NOT NULL,
      createdAt DATETIME NOT NULL,
      updatedAt DATETIME NOT NULL,
      FOREIGN KEY (topicId) REFERENCES topics(id)
    );
  `);
  console.log('✅ Questions table created');
}

async function runMigrations() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    await createQuestionsTable();

    console.log('🎉 Migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration error:', error);
    process.exit(1);
  }
}

runMigrations();
