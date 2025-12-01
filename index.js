// 1. Import the Express module
const express = require('express');

// 2. Create an Express application instance
const app = express();

// 3. Define the port the server will listen on
const PORT = 3000;

// --- SERVER ROUTES (API Endpoints) ---

// A. Home Route (GET /) edit ditp
// This handles requests to the base URL (e.g., http://localhost:3000/)
app.get('/', (req, res) => {
  // res.send() is a quick way to send a response back to the client
  res.send('Welcome to the Express Node.js Server! This is the home page.');
});

// B. About Route (GET /about)
// This handles requests to a specific path (e.g., http://localhost:3000/about)
app.get('/about', (req, res) => {
  // It's common to send JSON data for API responses
  res.json({
    message: 'This is a simple server example.',
    author: 'Gemini AI'
  });
});

// C. Parameter Route (GET /users/:id)
// The ':id' creates a dynamic segment.
app.get('/users/:id', (req, res) => {
  const userId = req.params.id; // Access the dynamic part of the URL
  res.send(`You requested data for user ID: ${userId}`);
});

// --- START THE SERVER ---

// 4. Tell the Express app to listen for connections on the specified port
app.listen(PORT, () => {
  // This message is logged to your terminal when the server successfully starts
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`Visit: http://localhost:${PORT}`);
});