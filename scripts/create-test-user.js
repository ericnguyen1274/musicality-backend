require('dotenv').config();
const bcrypt = require('bcryptjs');
const { Client } = require('pg');

(async () => {
  try {
    const DATABASE_URL = process.env.DATABASE_URL;
    if (!DATABASE_URL) {
      console.error('DATABASE_URL not set in .env');
      process.exit(1);
    }

    const client = new Client({ connectionString: DATABASE_URL });
    await client.connect();

    const email = 'test@example.com';
    const name = 'Test User';
    const plain = 'Password1@';
    const hash = await bcrypt.hash(plain, 10);

    // Insert/update without created_at (adjusted for your schema)
    const insert = `
      INSERT INTO users (name, email, password, "isVerified")
      VALUES ($1, $2, $3, true)
      ON CONFLICT (email) DO UPDATE
        SET password = EXCLUDED.password, "isVerified" = true
      RETURNING id, email, "isVerified";
    `;
    const res = await client.query(insert, [name, email.toLowerCase(), hash]);

    console.log('Upserted user:', res.rows[0]);
    await client.end();
    process.exit(0);
  } catch (err) {
    console.error('Error creating test user:', err && err.message ? err.message : err);
    process.exit(1);
  }
})();