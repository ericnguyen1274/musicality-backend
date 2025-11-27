const axios = require('axios');

class AIService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.baseURL = 'https://api.openai.com/v1';
  }

  async chat(message, conversationHistory = []) {
    try {
      const messages = [
        {
          role: 'system',
          content: 'You are an expert music producer AI assistant. Help users with beat making, music production advice, mixing tips, and creative ideas. Be conversational, helpful, and provide practical instructions.'
        },
        ...conversationHistory,
        {
          role: 'user',
          content: message
        }
      ];

      const response = await axios.post(`${this.baseURL}/chat/completions`, {
        model: 'gpt-4',
        messages,
        max_tokens: 1000,
        temperature: 0.7
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return {
        response: response.data.choices[0].message.content,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('AI Service Error:', error.response?.data || error.message);
      throw new Error('Failed to get AI response');
    }
  }
}

module.exports = new AIService();
