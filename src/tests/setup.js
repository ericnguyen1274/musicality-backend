beforeAll(async () => {
  require('dotenv').config();
  const { initDB } = require('../config/db');
  const { initRedis } = require('../config/redis');
  await initDB();
  await initRedis();
  console.log('DB and Redis initialized for tests');
});

afterAll(async () => {
  console.log('Cleanup after tests');
});
