// Mock the DB for tests
jest.mock('../config/db', () => ({
  getDB: () => ({
    query: jest.fn().mockResolvedValue({ rows: [] }),
  }),
}));

// Mock auth service
jest.mock('../modules/auth/auth.service', () => ({
  register: jest.fn(),
  login: jest.fn(),
}));

const request = require('supertest');
const app = require('../app');
const authService = require('../modules/auth/auth.service');

describe('Auth API tests', () => {
  test('Signup with valid data should succeed', async () => {
    authService.register.mockResolvedValue({ user: { id: 1, email: 'testuser@example.com' } });
    const res = await request(app)
      .post('/api/auth/authform')
      .send({
        mode: 'signup',
        name: 'Test User',
        email: 'testuser@example.com',
        password: 'password123',
        confirmpwd: 'password123',
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toMatch(/Signup success/i);
  });

  test('Signup with mismatched passwords should fail', async () => {
    const res = await request(app)
      .post('/api/auth/authform')
      .send({
        mode: 'signup',
        name: 'Test User',
        email: 'testuser2@example.com',
        password: 'password123',
        confirmpwd: 'password321',
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/Passwords do not match/i);
  });

  test('Login with unregistered user should fail', async () => {
    authService.login.mockRejectedValue(new Error('Invalid credentials'));
    const res = await request(app)
      .post('/api/auth/authform')
      .send({
        mode: 'login',
        email: 'nonexistent@example.com',
        password: 'password123',
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/Invalid credentials/i);
  });

  // Additional tests for login with verified user would require mocking or setup

});
