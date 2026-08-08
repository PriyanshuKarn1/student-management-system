const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());           // Allow cross-origin requests (frontend <-> backend)
app.use(express.json());   // Parse incoming JSON request bodies

// Test route
app.get('/', (req, res) => {
  res.send('Student Management System API is running...');
});

// Student routes
app.use('/api/students', require('./routes/studentRoutes'));

// Define PORT
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});