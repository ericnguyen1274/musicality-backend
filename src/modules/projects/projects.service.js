const projectRepo = require('./projects.repository');

class ProjectService {
  async create(user_id, data) {
    return projectRepo.create({ ...data, user_id });
  }

  async update(id, data) {
    return projectRepo.update(id, data);
  }

  async getById(id) {
    return projectRepo.findById(id);
  }

  async getAllByUser(user_id) {
    return projectRepo.findAllByUser(user_id);
  }

  async delete(id) {
    return projectRepo.delete(id);
  }
}

module.exports = new ProjectService();
