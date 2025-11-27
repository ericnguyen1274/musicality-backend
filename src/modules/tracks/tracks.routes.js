const express = require('express');
const router = express.Router();
const trackController = require('./tracks.controller');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.post('/', trackController.create.bind(trackController));
router.get('/', trackController.list.bind(trackController));
router.get('/:id', trackController.get.bind(trackController));
router.put('/:id', trackController.update.bind(trackController));
router.delete('/:id', trackController.remove.bind(trackController));

module.exports = router;
