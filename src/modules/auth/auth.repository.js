const { getDB } = require('../../config/db');
const User = require('./auth.model');

class AuthRepository {
  constructor() {
    this.pool = null;
  }

  async init() {
    if (!this.pool) {
      this.pool = getDB();
    }
  }

  async createUser(user) {
    await this.init();
    const query = 'INSERT INTO users(email, password) VALUES($1, $2) RETURNING *';
    const values = [user.email, user.password];
    const { rows } = await this.pool.query(query, values);
    return new User(rows[0]);
  }

  async findByEmail(email) {
    await this.init();
    const query = 'SELECT * FROM users WHERE email=$1';
    const { rows } = await this.pool.query(query, [email]);
    if (!rows[0]) return null;
    return new User(rows[0]);
  }
}

module.exports = new AuthRepository();
