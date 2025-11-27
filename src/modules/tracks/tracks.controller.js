const trackService = require('./tracks.service');
const { success, error } = require('../../utils/response');

class TrackController {
  async create(req, res) {
    try {
      const data = await trackService.create(req.body.project_id, req.body);
      return success(res, data, 'Track created');
    } catch (err) {
      return error(res, err.message);
    }
  }

  async list(req, res) {
    try {
      const data = await trackService.list(req.query.project_id);
      return success(res, data, 'Tracks list');
    } catch (err) {
      return error(res, err.message);
    }
  }

  async get(req, res) {
    try {
      const data = await trackService.get(req.params.id);
      return success(res, data, 'Track details');
    } catch (err) {
      return error(res, err.message);
    }
  }

  async update(req, res) {
    try {
      const data = await trackService.update(req.params.id, req.body);
      return success(res, data, 'Track updated');
    } catch (err) {
      return error(res, err.message);
    }
  }

  async remove(req, res) {
    try {
      await trackService.remove(req.params.id);
      return success(res, null, 'Track deleted');
    } catch (err) {
      return error(res, err.message);
    }
  }
}

module.exports = new TrackController();
