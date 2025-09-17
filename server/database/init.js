const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'polyclinic.db');
const db = new sqlite3.Database(dbPath);

// Создаём таблицы
db.serialize(() => {
  // Первая таблица: Врачи
  db.run(`CREATE TABLE IF NOT EXISTS doctors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    specialty TEXT NOT NULL,
    experience INTEGER,
    photo TEXT,
    phone TEXT,
    email TEXT,
    schedule TEXT,
    room INTEGER,
    is_active INTEGER DEFAULT 1
  )`);

  // Вторая таблица: Пациенты
  db.run(`CREATE TABLE IF NOT EXISTS patients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    birth_date TEXT,
    address TEXT,
    phone TEXT,
    email TEXT,
    medical_card TEXT,
    photo TEXT,
    registration_date TEXT,
    last_visit TEXT
  )`);

  // Заполняем таблицы данными
  const doctorsStmt = db.prepare(`INSERT INTO doctors 
    (name, specialty, experience, photo, phone, email, schedule, room, is_active) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  
  const patientsStmt = db.prepare(`INSERT INTO patients 
    (full_name, birth_date, address, phone, email, medical_card, photo, registration_date, last_visit) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);

  // Генерируем 100 записей для каждой таблицы
  for (let i = 1; i <= 100; i++) {
    // Заполняем врачей
    doctorsStmt.run(
      'Доктор ' + i,
      'Специальность ' + (i % 5 + 1),
      Math.floor(Math.random() * 30) + 1,
      '/api/placeholder/150/150?doctor=' + i,
      '+7-999-' + (100 + i) + '-' + (1000 + i),
      'doctor' + i + '@polyclinic.ru',
      'Пн-Пт ' + (8 + i % 5) + '-' + (16 + i % 3),
      100 + i,
      1
    );

    // Заполняем пациентов
    patientsStmt.run(
      'Пациент ' + i,
      '19' + (70 + i % 30) + '-' + ((i % 12) + 1) + '-' + ((i % 28) + 1),
      'ул. Примерная, д. ' + i + ', кв. ' + (i % 50 + 1),
      '+7-999-' + (200 + i) + '-' + (2000 + i),
      'patient' + i + '@mail.ru',
      'МК №' + (1000 + i),
      '/api/placeholder/150/150?patient=' + i,
      '2023-' + ((i % 12) + 1) + '-' + ((i % 28) + 1),
      '2023-' + ((i % 12) + 1) + '-' + ((i % 28) + 1)
    );
  }

  doctorsStmt.finalize();
  patientsStmt.finalize();

  console.log('🍬 База данных заполнена 100 записями в каждой таблице!');
});

db.close();