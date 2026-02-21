const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const validateUser = require('../middleware/validate');

const DB_PATH = path.join(__dirname, '../data/users.json');

// Helper - JSON file read பண்ணு
function readUsers() {
  if (!fs.existsSync(DB_PATH)) return [];
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data || '[]');
}

// Helper - JSON file write பண்ணு
function saveUsers(users) {
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
}

// POST /api/register
router.post('/register', (req, res) => {
  const data = req.body;

  // Step 1: Server-side validation
  const errors = validateUser(data);
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors: errors
    });
  }

  // Step 2: Duplicate check
  const users = readUsers();

  const emailExists = users.find(u => u.email === data.email);
  if (emailExists) {
    return res.status(400).json({
      success: false,
      errors: ['Email already registered']
    });
  }

  const usernameExists = users.find(u => u.username === data.username);
  if (usernameExists) {
    return res.status(400).json({
      success: false,
      errors: ['Username already taken']
    });
  }

  // Step 3: Save user
  const newUser = {
    id: 'usr_' + Math.random().toString(36).substr(2, 8),
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.trim(),
    username: data.username.trim(),
    role: data.role,
    dob: data.dob,
    password: data.password, // Real project-la hash pannanum!
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  // Step 4: Success response
  return res.status(201).json({
    success: true,
    message: 'Account created successfully!',
    userId: newUser.id
  });
});

module.exports = router;