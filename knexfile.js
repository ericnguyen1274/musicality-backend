require('dotenv').config();
const { DATABASE_URL } = require('./src/config/index');

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
module.exports = {
  development: {
    client: 'pg',
    connection: DATABASE_URL,
    migrations: {
      directory: './src/migrations/knex',
      tableName: 'knex_migrations'
    }
  },

  production: {
    client: 'pg',
    connection: DATABASE_URL,
    migrations: {
      directory: './src/migrations/knex',
      tableName: 'knex_migrations'
    }
  }
};
