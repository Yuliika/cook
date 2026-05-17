const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'SUPER_SECRET_KEY_123';

app.use(express.json());


const db = new sqlite3.Database('./recipes.db', (err) => {
  if (err) console.error("Помилка бази:", err.message);
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    fullTitle TEXT,
    type TEXT,
    img TEXT,
    ingredients TEXT,
    method TEXT,
    userId INTEGER, -- Поле для зв'язку рецепту з конкретним користувачем
    FOREIGN KEY(userId) REFERENCES users(id)
  )`);
});

app.use(express.static(path.join(__dirname, '../cooksite/cook-recipe/build')));


const authenticate = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId; 
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};


app.post('/api/recipes', authenticate, (req, res) => {
  const { title, fullTitle, type, img, ingredients, method } = req.body;
  const currentUserId = req.userId; 

  const sql = `INSERT INTO recipes (title, fullTitle, type, img, ingredients, method, userId) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  const params = [title, fullTitle, type, img, ingredients, method, currentUserId];

  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
   
    res.status(201).json({ id: this.lastID, title, fullTitle, type, img, ingredients, method, userId: currentUserId });
  });
});

app.get('/api/recipes/sorted', authenticate, (req, res) => {

  db.all("SELECT * FROM recipes WHERE userId = ? ORDER BY id DESC", [req.userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});


app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const hashed = await bcrypt.hash(password, 12);
    db.run(`INSERT INTO users (email, password, name) VALUES (?, ?, ?)`, [email, hashed, name], function (err) {
      if (err) return res.status(400).json({ error: "Користувач вже існує!" });
      const token = jwt.sign({ userId: this.lastID }, JWT_SECRET, { expiresIn: '1h' });
      res.status(201).json({ token });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, '../cooksite/cook-recipe/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`=== Сервер успішно запущено на порту ${PORT} ===`);
});