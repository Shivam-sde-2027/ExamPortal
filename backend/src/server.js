import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import examRoutes from './routes/examRoutes.js';
import resultRoutes from './routes/resultRoutes.js';
import questionBankRoutes from './routes/questionBankRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import http from 'http';
import { Server } from 'socket.io';
import helmet from 'helmet';
import xss from 'xss-clean';
import { check, validationResult } from 'express-validator';

dotenv.config();
const app = express();

connectDB();

const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Example event for exam updates
  socket.on('exam-update', (data) => {
    console.log('Exam update received:', data);
    io.emit('exam-update', data); // Broadcast to all connected clients
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected:', socket.id);
  });
});

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
  })
);

app.use(helmet());
app.use(xss());

app.get('/', (req, res) => {
  res.json({ message: 'Exam Portal API running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/question-bank', questionBankRoutes);
app.use('/api/analytics', analyticsRoutes);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { app, server, io };

