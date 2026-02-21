const express = require('express');
const cors = require('cors');
const path = require('path');
const registerRoute = require('./routes/register');
const loginRoute = require('./routes/login');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api', registerRoute);
app.use('/api', loginRoute);

// Server Start
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});