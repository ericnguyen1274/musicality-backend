const express = require('express');
const router = express.Router();
const projectController = require('./projects.controller');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware); 

router.post('/', projectController.create.bind(projectController));
router.put('/:id', projectController.update.bind(projectController));
router.get('/:id', projectController.getById.bind(projectController));
router.get('/', projectController.getAllByUser.bind(projectController));
router.delete('/:id', projectController.delete.bind(projectController));

module.exports = router;
