const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend client
app.use(cors({
  origin: '*', // For development accessibility, can narrow in production
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Log incoming API calls
app.use((req, res, next) => {
  console.log(`[API CALL] ${req.method} ${req.url}`);
  next();
});

// Routing endpoints
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/notes', require('./routes/noteRoutes'));

// Basic status check route
app.get('/api/status', (req, res) => {
  res.json({ status: 'active', time: new Date() });
});

// Start Express server after DB connection is established
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`AETHER OS backend active on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Core DB Connection failure. Shutting down Express server:', err);
    process.exit(1);
  });
