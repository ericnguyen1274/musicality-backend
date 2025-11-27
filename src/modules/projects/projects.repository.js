const { getDB } = require('../../config/db');
const Project = require('./projects.model');

class ProjectRepository {
  constructor() {
    this.pool = null;
  }

  async init() {
    if (!this.pool) this.pool = getDB();
  }

  async create(project) {
    await this.init();
    const result = await this.pool.query(
      'INSERT INTO projects (name, description, user_id, data) VALUES ($1, $2, $3, $4) RETURNING id',
      [project.name, project.description, project.user_id, project.data]
    );
    return new Project({ id: result.rows[0].id, ...project });
  }

  async update(id, data) {
    await this.init();
    await this.pool.query('UPDATE projects SET data = $1 WHERE id = $2', [data, id]);
    const project = await this.findById(id);
    return project;
  }

  async findById(id) {
    await this.init();
    const result = await this.pool.query('SELECT * FROM projects WHERE id = $1', [id]);
    if (!result.rows[0]) return null;
    return new Project(result.rows[0]);
  }

  async findAllByUser(user_id) {
    await this.init();
    const result = await this.pool.query('SELECT * FROM projects WHERE user_id = $1', [user_id]);
    return result.rows.map(row => new Project(row));
  }

  async delete(id) {
    await this.init();
    await this.pool.query('DELETE FROM projects WHERE id = $1', [id]);
    return true;
  }
}

module.exports = new ProjectRepository();
