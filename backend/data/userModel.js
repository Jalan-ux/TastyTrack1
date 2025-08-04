const { pool } = require('../config/db');

// Create user table if not exists (run once in setup)
async function createUserTable() {
  await pool.execute(`CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20) UNIQUE,
    password VARCHAR(255),
    membership_status VARCHAR(20) DEFAULT 'regular',
    monthly_order_total DECIMAL(10,2) DEFAULT 0,
    ordered_booked_number INT DEFAULT 0
  )`);
}

async function createUser({ name, email, phone, password, role }) {
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, phone, password, role || 'user']
  );
  return result.insertId;
}

async function findUserByEmailOrPhone(identifier) {
  const [rows] = await pool.execute(
    'SELECT * FROM users WHERE email = ? OR phone = ?',
    [identifier, identifier]
  );
  return rows[0];
}

module.exports = { createUserTable, createUser, findUserByEmailOrPhone }; 