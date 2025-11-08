const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/todos', require('./routes/todoRoutes'));

// Serve frontend (React build)
app.use(express.static(path.join(__dirname, 'public')));

// Express 5 fix: must use /* not *
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
