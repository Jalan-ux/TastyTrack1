const { pool } = require('./config/db');

async function setupDatabase() {
  try {
    console.log('Setting up database tables...');

    // Add created_at column to bookings table if it doesn't exist
    try {
      await pool.execute(`
        ALTER TABLE bookings 
        ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      `);
      console.log('✓ Added created_at column to bookings table');
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('✓ created_at column already exists in bookings table');
      } else {
        console.error('Error adding created_at to bookings:', err.message);
      }
    }

    // Add created_at column to orders table if it doesn't exist
    try {
      await pool.execute(`
        ALTER TABLE orders 
        ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      `);
      console.log('✓ Added created_at column to orders table');
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('✓ created_at column already exists in orders table');
      } else {
        console.error('Error adding created_at to orders:', err.message);
      }
    }

    // Add paymentMethod column to orders table if it doesn't exist
    try {
      await pool.execute(`
        ALTER TABLE orders 
        ADD COLUMN paymentMethod VARCHAR(50) DEFAULT 'on delivery'
      `);
      console.log('✓ Added paymentMethod column to orders table');
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('✓ paymentMethod column already exists in orders table');
      } else {
        console.error('Error adding paymentMethod to orders:', err.message);
      }
    }

    // Add total_ordered_amount column to users table if it doesn't exist
    try {
      await pool.execute(`
        ALTER TABLE users 
        ADD COLUMN total_ordered_amount DECIMAL(10,2) DEFAULT 0
      `);
      console.log('✓ Added total_ordered_amount column to users table');
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('✓ total_ordered_amount column already exists in users table');
      } else {
        console.error('Error adding total_ordered_amount to users:', err.message);
      }
    }

    // Add role column to users table if it doesn't exist
    try {
      await pool.execute(`
        ALTER TABLE users 
        ADD COLUMN role VARCHAR(20) DEFAULT 'user'
      `);
      console.log('✓ Added role column to users table');
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('✓ role column already exists in users table');
      } else {
        console.error('Error adding role to users:', err.message);
      }
    }

    console.log('Database setup completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Database setup failed:', err);
    process.exit(1);
  }
}

setupDatabase(); 