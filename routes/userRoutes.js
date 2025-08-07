const express = require('express');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/userController');
const auth = require('../middleware/auth');

// Register route (no login required)
router.post('/register', registerUser);

//  Login route (no login required)
router.post('/login', loginUser);

//  Protected: Profile route (JWT token required)
router.get('/profile', auth, (req, res) => {
  res.json(req.user); // User already set in auth middleware
});

module.exports = router;
