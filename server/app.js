const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Подключаемся к базе данных
const dbPath = path.join(__dirname, 'database', 'polyclinic.db');
const db = new sqlite3.Database(dbPath);

// 🎀 API маршруты
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// 🍭 ОБСЛУЖИВАЕМ СТАТИЧЕСКИЕ ФАЙЛЫ VUE (АБСОЛЮТНЫЙ ПУТЬ)
app.use(express.static('/home/trahoslav/polyclinic-app/client/dist'));

// 🍬 Для Vue Router
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile('/home/trahoslav/polyclinic-app/client/dist/index.html');
});

app.listen(PORT, () => {
  console.log('💖 Сервер запущен на порту ' + PORT);
});