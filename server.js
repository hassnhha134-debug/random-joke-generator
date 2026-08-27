import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jokeRoutes from './routes/jokes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/jokes', jokeRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: '✅ Server is running', time: new Date().toISOString() });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🎭 Joke Generator Server running on http://localhost:${PORT}`);
});