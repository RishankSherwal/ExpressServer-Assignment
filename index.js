const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());

app.use(express.json());

app.use((req, res, next) => {
  const url = req.originalUrl || req.url;
  const method = req.method;
  const time = new Date().toISOString();
  const ip = req.ip || req.connection.remoteAddress;
  
  console.log(`[${time}] ${method} ${url} - IP: ${ip}`);
  next();
});

app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  res.json({
    message: 'User ID retrieved successfully from route params',
    userId: userId
  });
});

app.get('/search', (req, res) => {
  const query = req.query.q;
  res.json({
    message: 'Search query retrieved successfully from query params',
    query: query || null
  });
});

app.post('/submit', (req, res) => {
  const requestBody = req.body;
  res.json({
    message: 'Data retrieved successfully from request body',
    body: requestBody
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
