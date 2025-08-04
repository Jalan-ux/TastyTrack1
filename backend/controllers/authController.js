const { pool } = require('../config/db');
const bcrypt = require('bcrypt');
const userModel = require('../data/userModel');

exports.signup = async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ error: 'Name, email, phone, and password are required.' });
  }
  try {
    // Check for existing user
    const existing = await userModel.findUserByEmailOrPhone(email) || await userModel.findUserByEmailOrPhone(phone);
    if (existing) {
      return res.status(400).json({ error: 'User already exists with this email or phone.' });
    }
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    // Determine role
    let role = 'user';
    if ((email === 'admin@gmail.com' || phone === '9822867630') && password === 'admin123') {
      role = 'admin';
    }
    // Insert new user
    const userId = await userModel.createUser({ name, email, phone, password: hashedPassword, role });
    res.json({
      message: 'Signup successful!',
      user: { id: userId, name, email, phone, role }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to sign up user.' });
  }
};

// Add login endpoint
exports.login = async (req, res) => {
  const { identifier, password } = req.body; // identifier can be email or phone
  if (!identifier || !password) {
    return res.status(400).json({ error: 'Email/phone and password are required.' });
  }
  try {
    const user = await userModel.findUserByEmailOrPhone(identifier);
    if (!user) {
      return res.status(400).json({ error: 'User not found.' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid password.' });
    }
    // Determine role
    let role = user.role || 'user';
    if ((user.email === 'admin@gmail.com' || user.phone === '9822867630') && password === 'admin123') {
      role = 'admin';
    }
    res.json({
      message: 'Login successful!',
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to login.' });
  }
}; 