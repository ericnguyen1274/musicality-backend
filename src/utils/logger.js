const { createLogger, transports, format } = require('winston');

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.splat(),
    format.json()
  ),
  defaultMeta: { service: 'musicality-backend' },
  transports: [new transports.Console()],
});

const initLogger = () => {
  console.log('Logger initialized');
};

module.exports = { logger, initLogger };
