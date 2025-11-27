const { getDB } = require('../../config/db');
const Track = require('./tracks.model');

class TrackRepository {
  constructor() {
    this.pool = null;
  }

  async init() {
    if (!this.pool) {
      this.pool = getDB();
    }
  }

  async create(track) {
    await this.init();
    const query = 'INSERT INTO tracks(name, project_id, duration) VALUES($1,$2,$3) RETURNING *';
    const { rows } = await this.pool.query(query, [track.name, track.project_id, track.duration]);
    return new Track(rows[0]);
  }

  async findAllByProject(project_id) {
    await this.init();
    const { rows } = await this.pool.query('SELECT * FROM tracks WHERE project_id=$1', [project_id]);
    return rows.map(r => new Track(r));
  }

  async findById(id) {
    await this.init();
    const { rows } = await this.pool.query('SELECT * FROM tracks WHERE id=$1', [id]);
    return rows[0] ? new Track(rows[0]) : null;
  }

  async update(id, data) {
    await this.init();
    const query = 'UPDATE tracks SET name=$1, duration=$2 WHERE id=$3 RETURNING *';
    const { rows } = await this.pool.query(query, [data.name, data.duration, id]);
    return rows[0] ? new Track(rows[0]) : null;
  }

  async delete(id) {
    await this.init();
    await this.pool.query('DELETE FROM tracks WHERE id=$1', [id]);
    return true;
  }
}

module.exports = new TrackRepository();
