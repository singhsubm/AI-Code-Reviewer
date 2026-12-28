const express = require('express');
const cors = require('cors');
const aiRoutes = require('./routes/ai.routes');

const app = express();
const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);

app.use(cors({
  origin(origin, callback) {
    // Allow non-browser clients that do not send an Origin header.
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    const error = new Error('Origin is not allowed by this API.');
    error.statusCode = 403;
    return callback(error);
  }
}));

app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'ai-code-reviewer-api' });
});

app.use('/ai', aiRoutes);

app.use((error, req, res, next) => {
  const statusCode = Number(error.statusCode || error.status) || 500;
  if (statusCode >= 500) {
    // Do not log submitted source code or provider response bodies.
    console.error('AI API request failed:', error.message);
  }

  return res.status(statusCode).json({
    error: statusCode >= 500 ? 'The review service is temporarily unavailable.' : error.message
  });
});

module.exports = app;
