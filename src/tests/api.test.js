const request = require('supertest');
const app = require('../app');

describe('API basic test', () => {
  it('should return health', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
