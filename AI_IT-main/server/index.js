import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cron from 'node-cron';
import { CrewSystem } from './crew/CrewSystem.js';
import { DigestStorage } from './storage/DigestStorage.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Initialize systems
const crewSystem = new CrewSystem();
const digestStorage = new DigestStorage();

// Health check endpoint
app.get('/api/health', (req, res) => {
  console.log('Health check endpoint called');
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    uptime: process.uptime()
  });
});

// Test endpoint
app.get('/api/test', (req, res) => {
  console.log('Test endpoint called');
  res.json({ message: 'Backend is working!', timestamp: new Date().toISOString() });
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
    const status = crewSystem.getStatus();
    res.json(status);
  } catch (error) {
    console.error('Error fetching status:', error);
    res.status(500).json({ error: 'Failed to fetch status' });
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

// Schedule daily digest generation at 6:00 AM
cron.schedule('0 6 * * *', async () => {
  try {
    console.log('Starting scheduled daily digest generation...');
    const digest = await crewSystem.generateDailyDigest();
    await digestStorage.save(digest);
    console.log('Daily digest generated successfully');
  } catch (error) {
    console.error('Error in scheduled digest generation:', error);
  }
});

app.listen(PORT, () => {
  console.log(`AI Daily Digest Crew server running on port ${PORT}`);
  console.log('Daily digest scheduled for 6:00 AM every day');
});