const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000; // Beget сам назначит порт

// Первым делом проверяем API-запросы
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Привет, няшный мир!' });
});

// Если это не API, то отдаём статику из папки 'dist'
app.use(express.static(path.join(__dirname, 'dist')));

// Важно: этот обработчик должен быть последним.
// Он отправляет index.html для любого запроса, не匹配ющего предыдущим правилам (для SPA Vue Router).
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log('Сервер запущен на порту ${PORT}~! Kawaii!');
});