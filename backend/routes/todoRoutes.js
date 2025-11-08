const express = require('express');
const router = express.Router();
const fs = require('fs-extra');
const path = require('path');

const dataFile = path.join(__dirname, '../data/todos.json');

// Helper to read & write JSON safely
async function readTodos() {
  try {
    const data = await fs.readFile(dataFile, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeTodos(todos) {
  await fs.writeFile(dataFile, JSON.stringify(todos, null, 2));
}

// --- Routes ---

// Get all todos
router.get('/', async (req, res) => {
  const todos = await readTodos();
  res.json(todos);
});

// Add a new todo
router.post('/', async (req, res) => {
  const todos = await readTodos();
  const newTodo = {
    id: Date.now().toString(),
    text: req.body.text,
    completed: false,
  };
  todos.push(newTodo);
  await writeTodos(todos);
  res.json(newTodo);
});

// Toggle complete
router.put('/:id', async (req, res) => {
  const todos = await readTodos();
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });

  todo.completed = !todo.completed;
  await writeTodos(todos);
  res.json(todo);
});

// Delete todo
router.delete('/:id', async (req, res) => {
  let todos = await readTodos();
  const newTodos = todos.filter(t => t.id !== req.params.id);
  if (todos.length === newTodos.length) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  await writeTodos(newTodos);
  res.json({ message: 'Deleted successfully' });
});

module.exports = router;
