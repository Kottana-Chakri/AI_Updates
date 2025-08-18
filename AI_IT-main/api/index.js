import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { CrewSystem } from '../server/crew/CrewSystem.js';
import { DigestStorage } from '../server/storage/DigestStorage.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    /^https:\/\/.*\.vercel\.app$/,
    process.env.FRONTEND_URL
  ].filter(Boolean),
  credentials: true
}));
app.use(express.json());

// Initialize systems
const crewSystem = new CrewSystem();
const digestStorage = new DigestStorage();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Routes
app.get('/api/digest/latest', async (req, res) => {
  try {
    const latestDigest = await digestStorage.getLatest();
    res.json(latestDigest);
  } catch (error) {
    console.error('Error fetching latest digest:', error);
    res.status(500).json({ error: 'Failed to fetch latest digest' });
  }
});

app.get('/api/digest/history/:days', async (req, res) => {
  try {
    const days = parseInt(req.params.days) || 7;
    const history = await digestStorage.getHistory(days);
    res.json(history);
  } catch (error) {
    console.error('Error fetching digest history:', error);
    res.status(500).json({ error: 'Failed to fetch digest history' });
  }
});

app.post('/api/digest/generate', async (req, res) => {
  try {
    const digest = await crewSystem.generateDailyDigest();
    await digestStorage.save(digest);
    res.json(digest);
  } catch (error) {
    console.error('Error generating digest:', error);
    res.status(500).json({ error: 'Failed to generate digest' });
  }
});

app.get('/api/digest/status', async (req, res) => {
  try {
    const status = await crewSystem.getStatus();
    res.json(status);
  } catch (error) {
    console.error('Error fetching status:', error);
    res.status(500).json({ error: 'Failed to fetch status' });
  }
});

// Export for Vercel
export default app;
