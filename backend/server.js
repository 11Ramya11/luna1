const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/teams', require('./routes/teams'));
app.use('/api/questions', require('./routes/questions'));
app.use('/api/experts', require('./routes/experts'));
app.use('/api/transition', require('./routes/transition'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Luna1 Backend API is running!' });
});

app.listen(PORT, () => {
  console.log(`Luna1 Backend running on port ${PORT}`);
});