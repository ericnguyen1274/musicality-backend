const app = require('./app');
const { initDB } = require('./config/db');
const { initRedis } = require('./config/redis');
const { logger } = require('./utils/logger');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await initDB();
    await initRedis();

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  } catch (err) {
    logger.error('Failed to start server:', err);
    process.exit(1);
  }
})();

