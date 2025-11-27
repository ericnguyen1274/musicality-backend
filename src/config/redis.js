const Redis = require('ioredis');
const { REDIS_URL } = require('./index');

let redis;

const initRedis = () => {
  redis = new Redis(REDIS_URL);
  redis.on('connect', () => console.log('Redis connected'));
  redis.on('error', (err) => console.error('Redis error', err));
};

const getRedis = () => redis;

module.exports = { initRedis, getRedis };
