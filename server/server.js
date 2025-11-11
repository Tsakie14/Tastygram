console.log('🟢 Running from', import.meta.url);
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { openDb } from './db.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// 🟢 Confirm file
console.log('🟢 Running from', import.meta.url);

// ✅ Initialize database
const initDb = async () => {
  const db = await openDb();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      author TEXT,
      ingredients TEXT,
      steps TEXT
    )
  `);
};
initDb();

// ✅ Root route
app.get('/', (req, res) => {
  res.send('✅ Backend is running');
});

// ✅ Recipes route
app.get('/recipes', async (req, res) => {
  try {
    const db = await openDb();
    const recipes = await db.all('SELECT * FROM recipes');
    res.json(recipes);
  } catch (err) {
    console.error('Error fetching recipes:', err);
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
});

// ✅ Add recipe
app.post('/recipes', async (req, res) => {
  const { title, description, author, ingredients, steps } = req.body;
  if (!title || !description || !author || !ingredients || !steps) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const db = await openDb();
    await db.run(
      'INSERT INTO recipes (title, description, author, ingredients, steps) VALUES (?, ?, ?, ?, ?)',
      [title, description, author, ingredients, steps]
    );
    res.json({ message: 'Recipe saved successfully!' });
  } catch (err) {
    console.error('Error saving recipe:', err);
    res.status(500).json({ error: 'Failed to save recipe.' });
  }
});

// ✅ Update a recipe by ID
app.put('/recipes/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, author, ingredients, steps } = req.body;

  if (!title || !description || !author || !ingredients || !steps) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const db = await openDb();
    await db.run(
      'UPDATE recipes SET title = ?, description = ?, author = ?, ingredients = ?, steps = ? WHERE id = ?',
      [title, description, author, JSON.stringify(ingredients), steps, id]
    );
    res.json({ message: 'Recipe updated successfully!' });
  } catch (err) {
    console.error('Error updating recipe:', err);
    res.status(500).json({ error: 'Failed to update recipe.' });
  }
});


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
