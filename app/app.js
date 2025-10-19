// app.js - simple web app with health and request logging
const express = require('express');
const os = require('os');
const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());

// simple request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - from ${req.ip}`);
  next();
});

app.get('/', (req, res) => {
  res.send(`Hello from webapp! Host: ${os.hostname()}`);
});

app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/stress', (req, res) => {
  // endpoint to generate CPU load for testing scaling
  const ms = parseInt(req.query.ms || '500');
  const start = Date.now();
  while (Date.now() - start < ms) {
    // busy loop
    Math.sqrt(Math.random() * 10000);
  }
  res.send(`stressed for ${ms}ms`);
});

app.listen(port, () => {
  console.log(`webapp listening on port ${port}`);
});
