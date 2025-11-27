const projectService = require('./projects.service');

class ProjectController {
  async create(req, res) {
    try {
      const user_id = req.user.id; 
      const project = await projectService.create(user_id, req.body);
      res.status(201).json(project);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const updated = await projectService.update(id, req.body.data);
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const project = await projectService.getById(id);
      if (!project) return res.status(404).json({ message: 'Project not found' });
      res.json(project);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async getAllByUser(req, res) {
    try {
      const user_id = req.user.id;
      const projects = await projectService.getAllByUser(user_id);
      res.json(projects);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      await projectService.delete(id);
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
}

module.exports = new ProjectController();
