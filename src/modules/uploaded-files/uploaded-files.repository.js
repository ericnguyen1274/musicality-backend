const { getDB } = require('../../config/db');
const UploadedFile = require('./uploaded-files.model');

class UploadedFilesRepository {
  constructor() {
    this.pool = null;
  }

  async init() {
    if (!this.pool) {
      this.pool = getDB();
    }
  }

  async create(file) {
    await this.init();
    const query = 'INSERT INTO uploaded_files(user_id, filename, original_name, size, type, path) VALUES($1,$2,$3,$4,$5,$6) RETURNING *';
    const { rows } = await this.pool.query(query, [file.user_id, file.filename, file.original_name, file.size, file.type, file.path]);
    return new UploadedFile(rows[0]);
  }

  async findAllByUser(user_id) {
    await this.init();
    const { rows } = await this.pool.query('SELECT * FROM uploaded_files WHERE user_id=$1 ORDER BY uploaded_at DESC', [user_id]);
    return rows.map(r => new UploadedFile(r));
  }

  async findById(id) {
    await this.init();
    const { rows } = await this.pool.query('SELECT * FROM uploaded_files WHERE id=$1', [id]);
    return rows[0] ? new UploadedFile(rows[0]) : null;
  }

  async delete(id) {
    await this.init();
    await this.pool.query('DELETE FROM uploaded_files WHERE id=$1', [id]);
    return true;
  }
}

module.exports = new UploadedFilesRepository();
