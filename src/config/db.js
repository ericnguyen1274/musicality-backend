const { Pool } = require('pg');
const { DATABASE_URL } = require('./index');

let pool;

const initDB = () => {
  if (!DATABASE_URL) {
    console.error('DATABASE_URL is not set');
    process.exit(1);
  }
  pool = new Pool({ connectionString: DATABASE_URL });
  pool.on('error', (err) => {
    console.error('Unexpected DB error', err);
    process.exit(-1);
  });
  console.log('Database connected');
};

const getDB = () => pool;

module.exports = { initDB, getDB };
