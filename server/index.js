const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Mock Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    res.json({ success: true, message: 'Login successful', user: { email } });
  } else {
    res.status(400).json({ success: false, message: 'Invalid credentials' });
  }
});

// Contact Form Log
app.post('/api/contact', (req, res) => {
  console.log('Contact Form Submission:', req.body);
  res.json({ success: true, message: 'Message received' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
