const express = require('express');
const router = express.Router();
const generatorController = require('./generator.controller');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.post('/chat', generatorController.chat.bind(generatorController));

module.exports = router;
