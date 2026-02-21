const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/users.json');

// Helper - users read பண்ணு
function readUsers() {
  if (!fs.existsSync(DB_PATH)) return [];
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data || '[]');
}

// POST /api/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Step 1: Empty check
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password required'
    });
  }

  // Step 2: User find பண்ணு
  const users = readUsers();
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Email not registered'
    });
  }

  // Step 3: Password check
  if (user.password !== password) {
    return res.status(401).json({
      success: false,
      message: 'Incorrect password'
    });
  }

  // Step 4: Success — user data அனுப்பு
  return res.status(200).json({
    success: true,
    message: 'Login successful!',
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      username: user.username,
      role: user.role,
      dob: user.dob,
      createdAt: user.createdAt
    }
  });
});

module.exports = router;