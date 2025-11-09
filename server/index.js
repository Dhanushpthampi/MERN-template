const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const testRoutes = require('./routes/test');

require('dotenv').config();

const app = express();
connectDB();

// Enable CORS for all origins (development)
app.use(cors());

// JSON middleware
app.use(express.json());
// Test DB routes
app.use('/api/test', testRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API is running...' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
