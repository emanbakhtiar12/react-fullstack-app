import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 8000;

// Enable CORS to allow frontend to make requests
app.use(cors());
app.use(express.json());

// Root route to verify server is running
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// API route
app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
