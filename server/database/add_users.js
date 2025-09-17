const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, 'polyclinic.db');
const db = new sqlite3.Database(dbPath);

// Создаём таблицу пользователей
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Добавляем тестовых пользователей
  const saltRounds = 10;
  const users = [
    { username: 'admin', email: 'admin@polyclinic.ru', password: 'admin123', role: 'admin' },
    { username: 'user1', email: 'user1@mail.ru', password: 'user123', role: 'user' },
    { username: 'user2', email: 'user2@mail.ru', password: 'user123', role: 'user' }
  ];

  const stmt = db.prepare('INSERT OR IGNORE INTO users (username, email, password, role) VALUES (?, ?, ?, ?)');

  users.forEach(user => {
    bcrypt.hash(user.password, saltRounds, (err, hash) => {
      if (err) throw err;
      stmt.run(user.username, user.email, hash, user.role);
    });
  });

  stmt.finalize();
  console.log('🍭 Пользователи добавлены!');
});

db.close();