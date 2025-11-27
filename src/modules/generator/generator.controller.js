const aiService = require('./ai.service');
const { success, error } = require('../../utils/response');

class GeneratorController {
  async chat(req, res) {
    try {
      const { message, conversationHistory } = req.body;
      if (!message) {
        return error(res, 'Message is required', 400);
      }

      const result = await aiService.chat(message, conversationHistory || []);
      return success(res, result, 'AI response generated successfully');
    } catch (err) {
      console.error('Generator error:', err);
      return error(res, err.message || 'Failed to get AI response');
    }
  }
}

module.exports = new GeneratorController();
