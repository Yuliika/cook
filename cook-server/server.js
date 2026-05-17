const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 5000;

// Мідлвар для читання JSON
app.use(express.json());

// Відкриваємо (або створюємо) файл реляційної бази даних прямо в папці сервера
const db = new sqlite3.Database('./recipes.db', (err) => {
  if (err) console.error("Помилка підключення до бази:", err.message);
  else console.log("Створено та підключено реляційну базу даних SQLite.");
});

// Автоматично створюємо таблицю рецептів, якщо її ще немає
db.run(`CREATE TABLE IF NOT EXISTS recipes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  fullTitle TEXT,
  type TEXT,
  img TEXT,
  ingredients TEXT,
  method TEXT
)`);

// Роздаємо статику React
app.use(express.static(path.join(__dirname, '../cooksite/cook-recipe/build')));

// API Маршрути

// 1. Отримати всі рецепти з бази даних
app.get('/api/recipes', (req, res) => {
  db.all("SELECT * FROM recipes", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// 2. Додати новий рецепт у базу даних
app.post('/api/recipes', (req, res) => {
  const { title, fullTitle, type, img, ingredients, method } = req.body;
  const sql = `INSERT INTO recipes (title, fullTitle, type, img, ingredients, method) VALUES (?, ?, ?, ?, ?, ?)`;
  const params = [title, fullTitle, type, img, ingredients, method];

  db.run(sql, params, function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({ id: this.lastID, title, fullTitle, type, img, ingredients, method });
  });
});

// Усі інші запити віддають React
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '../cooksite/cook-recipe/build', 'index.html'));
});

// Запуск
app.listen(PORT, () => {
  console.log(`=== Сервер успішно запущено! ===`);
  console.log(`Сервер працює на: http://localhost:${PORT}`);
});