const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const { errorHandler } = require('./middleware/error.middleware');
const { requestLogger } = require('./middleware/logger.middleware');

// Import routes
const authRoutes = require("./modules/auth/auth.routes");
const projectRoutes = require('./modules/projects/projects.routes');
const trackRoutes = require('./modules/tracks/tracks.routes');
const generatorRoutes = require('./modules/generator/generator.routes');

const app = express();

// Middleware basic
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Pretty print JSON responses
app.set('json spaces', 2);

// Logging
app.use(morgan('dev')); // log to console
app.use(requestLogger); // custom logger to file

// Routes
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Musicality Backend</title>
      </head>
      <body>
        <h1>Welcome to Musicality</h1>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/studio', (req, res) => {
  res.redirect('http://localhost:3000/studio');
});

app.use("/api/auth", authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tracks', trackRoutes);
app.use('/api/generator', generatorRoutes);

// Error Handler 
app.use(errorHandler);

module.exports = app;

app._router.stack.forEach(r => {
  if (r.route && r.route.path) {
    console.log(r.route.path)
  }
});
