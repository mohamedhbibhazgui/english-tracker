const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
console.log('MONGO_URI:', process.env.MONGO_URI);
// Create the app
const app = express();

// Middleware — these run on every request
app.use(cors());           // Allow mobile app to call this API
app.use(express.json());   // Parse incoming JSON (like request bodies)

// A test route — like @app.get("/") in Flask
app.get('/', (req, res) => {
  res.json({ message: 'English Tracker API is running ✅' });
});

// Connect to MongoDB, then start the server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
.catch((err) => {
  console.error('❌ MongoDB connection failed:', err.message);
  process.exit(1); // force exit with error code
});