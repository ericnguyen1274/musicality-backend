const { getDB } = require('../config/db');

const createUsersTable = async () => {
  const db = getDB();

  const query = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(20) UNIQUE,
      password VARCHAR(255) NOT NULL,
      "isVerified" BOOLEAN DEFAULT FALSE,
      "verificationToken" VARCHAR(255),
      "verificationTokenExpires" TIMESTAMP,
      "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await db.query(query);
    // Add phone column if not exists (for existing tables)
    const addPhoneQuery = `
      DO $$ 
      BEGIN 
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name='users' AND column_name='phone'
        ) THEN 
          ALTER TABLE users ADD COLUMN phone VARCHAR(20) UNIQUE; 
        END IF; 
      END $$;
    `;
    await db.query(addPhoneQuery);
    console.log('Users table created/updated successfully with phone column');
  } catch (error) {
    console.error('Error creating/updating users table:', error);
    throw error;
  }
};

module.exports = { createUsersTable };
