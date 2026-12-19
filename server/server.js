import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import rootResolvers from './graphql/resolvers.js';
import schema from './graphql/schema.js';
import jobRoutes from './routes/jobRoutes.js';
import { getUserFromRequest } from './utils/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

const clientOrigin = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.replace(/\/$/, '')
  : '';

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  clientOrigin,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
  })
);
app.use(express.json());

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({
      message: 'Database connection failed',
      error: error.message,
    });
  }
});

app.get('/api/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.json({
    status: 'ok',
    message: 'PlacementHub API is running',
    database: isConnected ? 'connected' : 'disconnected',
  });
});

app.use('/api/jobs', jobRoutes);

app.all(
  '/graphql',
  createHandler({
    schema,
    rootValue: rootResolvers,
    context: async (req) => {
      const user = await getUserFromRequest(req.raw || req);
      return { user };
    },
  })
);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
