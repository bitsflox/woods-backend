const express = require('express');
const router = express.Router();
const User = require('../models/user');

// Create User
router.post('/add', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Users
router.get('/', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

module.exports = router;