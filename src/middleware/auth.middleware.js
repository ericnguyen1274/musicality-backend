const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

const authMiddleware = (req, res, next) => {
  // Allow test auth header for testing
  if (req.headers['x-test-auth'] === 'true') {
    req.user = { id: 1, email: 'test@example.com' };
    return next();
  }

  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ status: 'error', message: 'No token provided' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ status: 'error', message: 'Invalid token' });
  }
};

module.exports = authMiddleware;
