import express from 'express';
import { startProctoring } from '../controllers/proctoringController.js';

const router = express.Router();

// Route to start proctoring
router.post('/:examId/start', startProctoring);

export default router;