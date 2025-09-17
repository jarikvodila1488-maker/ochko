const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, 'database', 'polyclinic.db');
const db = new sqlite3.Database(dbPath);

async function fixAdmin() {
  try {
    // Удаляем старого админа
    db.run('DELETE FROM users WHERE username = "admin"');
    
    // Создаём нового с правильным хешем
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    db.run(
      `INSERT INTO users (username, email, password, role) 
       VALUES (?, ?, ?, ?)`,
      ['admin', 'admin@polyclinic.ru', hashedPassword, 'admin'],
      function(err) {
        if (err) {
          console.error('Ошибка:', err.message);
        } else {
          console.log('👑 Админ пересоздан!');
          console.log('Логин: admin');
          console.log('Пароль: admin123');
          console.log('Хеш пароля:', hashedPassword);
        }
        db.close();
      }
    );
  } catch (err) {
    console.error('Ошибка:', err.message);
    db.close();
  }
}

fixAdmin();
