const trackRepo = require('./tracks.repository');

class TrackService {
  async create(project_id, data) {
    return trackRepo.create({ ...data, project_id });
  }

  async list(project_id) {
    return trackRepo.findAllByProject(project_id);
  }

  async get(id) {
    return trackRepo.findById(id);
  }

  async update(id, data) {
    return trackRepo.update(id, data);
  }

  async remove(id) {
    return trackRepo.delete(id);
  }
}

module.exports = new TrackService();
