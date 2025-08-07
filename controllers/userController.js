const User = require('../models/User');

const registerUser = async (req, res) => {
  const { name, email, password, role, societyName } = req.body;

  try {
    // Check: email already exists?
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Create new user (password automatically hashed in model)
    const newUser = new User({
      name,
      email,
      password,
      role,
      societyName
    });

    await newUser.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration' });
  }
};
const jwt = require('jsonwebtoken');

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password match
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Send token as cookie + response
    res
      .cookie('token', token, {
        httpOnly: true,
        secure: false,         // Set true if using HTTPS
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000
      })
      .json({
        message: 'Login successful',
        token, // optional: for Postman use
        user: {
          id: user._id,
          name: user.name,
          role: user.role,
          societyName: user.societyName
        }
      });

  } catch (error) {
    res.status(500).json({ message: 'Server error during login' });
  }
};
module.exports = {
  registerUser,
  loginUser
};
