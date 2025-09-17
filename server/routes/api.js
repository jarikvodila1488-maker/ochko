const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, '..', 'database', 'polyclinic.db');
const db = new sqlite3.Database(dbPath);

// ==================== АУТЕНТИФИКАЦИЯ ====================

// Регистрация
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  
  try {
    // Проверяем, что все поля заполнены
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Все поля обязательны для заполнения' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    db.run(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'Пользователь с таким именем или email уже существует' });
          }
          return res.status(500).json({ error: err.message });
        }
        res.json({ 
          message: 'Регистрация успешна!',
          id: this.lastID, 
          username, 
          email, 
          role: 'user' 
        });
      }
    );
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// Вход
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    if (!user) {
      res.status(400).json({ error: 'Пользователь не найден' });
      return;
    }
    
    try {
      if (await bcrypt.compare(password, user.password)) {
        res.json({ 
          id: user.id, 
          username: user.username, 
          email: user.email, 
          role: user.role 
        });
      } else {
        res.status(400).json({ error: 'Неверный пароль' });
      }
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
});

// ==================== ВРАЧИ ====================

// Получить всех врачей
router.get('/doctors', (req, res) => {
  db.all('SELECT * FROM doctors', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});
// Добавить врача (POST)
router.post('/doctors', (req, res) => {
  const { name, specialty, experience, phone, email, room, schedule } = req.body;
  
  db.run(
    `INSERT INTO doctors (name, specialty, experience, phone, email, room, schedule, photo) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, specialty, experience, phone, email, room, schedule, `/api/placeholder/150/150?doctor=new`],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, message: 'Врач добавлен' });
    }
  );
});

// Обновить врача (PUT)
router.put('/doctors/:id', (req, res) => {
  const id = req.params.id;
  const { name, specialty, experience, phone, email, room, schedule } = req.body;
  
  db.run(
    `UPDATE doctors 
     SET name = ?, specialty = ?, experience = ?, phone = ?, email = ?, room = ?, schedule = ?
     WHERE id = ?`,
    [name, specialty, experience, phone, email, room, schedule, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: 'Врач обновлён' });
    }
  );
});

// Удалить врача (DELETE)
router.delete('/doctors/:id', (req, res) => {
  const id = req.params.id;
  
  db.run('DELETE FROM doctors WHERE id = ?', id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Врач удалён' });
  });
});

// ==================== ПАЦИЕНТЫ ====================

// Получить всех пациентов
router.get('/patients', (req, res) => {
  db.all('SELECT * FROM patients', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Добавить пациента (POST)
router.post('/patients', (req, res) => {
  const { full_name, birth_date, address, phone, email, medical_card } = req.body;
  
  const registration_date = new Date().toISOString().split('T')[0];
  const last_visit = new Date().toISOString().split('T')[0];
  
  db.run(
    `INSERT INTO patients (full_name, birth_date, address, phone, email, medical_card, photo, registration_date, last_visit) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [full_name, birth_date, address, phone, email, medical_card, `/api/placeholder/150/150?patient=new`, registration_date, last_visit],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, message: 'Пациент добавлен' });
    }
  );
});
// Обновить пациента (PUT)
router.put('/patients/:id', (req, res) => {
  const id = req.params.id;
  const { full_name, birth_date, address, phone, email, medical_card } = req.body;
  
  db.run(
    `UPDATE patients 
     SET full_name = ?, birth_date = ?, address = ?, phone = ?, email = ?, medical_card = ?
     WHERE id = ?`,
    [full_name, birth_date, address, phone, email, medical_card, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: 'Пациент обновлён' });
    }
  );
});

// Удалить пациента (DELETE)
router.delete('/patients/:id', (req, res) => {
  const id = req.params.id;
  
  db.run('DELETE FROM patients WHERE id = ?', id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Пациент удалён' });
  });
});

// ==================== ЗАГЛУШКА ДЛЯ ИЗОБРАЖЕНИЙ ====================

// Заглушка для изображений
router.get('/placeholder/:width/:height', (req, res) => {
  const { width, height } = req.params;
  
  let text = 'Изображение';
  if (req.query.doctor) {
    text = 'Доктор ' + req.query.doctor;
  } else if (req.query.patient) {
    text = 'Пациент ' + req.query.patient;
  } else if (req.query.home) {
    text = 'Фото ' + req.query.home;
  } else if (req.query.about) {
    text = 'О нас ' + req.query.about;
  } else if (req.query.contacts) {
    text = 'Контакты ' + req.query.contacts;
  }
  
  const svg = '<svg width="' + width + '" height="' + height + '" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="100%" height="100%" fill="#ffb6c1"/>' +
    '<text x="50%" y="50%" font-family="Arial" font-size="20" fill="white" text-anchor="middle" dy=".3em">' + text + '</text>' +
  '</svg>';
  
  res.set('Content-Type', 'image/svg+xml');
  res.send(svg);
});

module.exports = router;