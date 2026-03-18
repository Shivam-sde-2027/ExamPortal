import express from 'express';
import { createExam, getExams, getExamById, monitorExam, updateExamSettings } from '../controllers/examController.js';
import { protect, requireRole, trackProctoringSignals } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, requireRole('Admin'), createExam);
router.get('/', protect, requireRole(['Student', 'Admin']), getExams);
router.get('/:id', protect, requireRole(['Student', 'Admin']), getExamById);
// Route for live monitoring
router.get('/:examId/monitor', protect, requireRole(['Admin']), monitorExam);
// Route to update exam settings
router.put('/:id/settings', protect, requireRole(['Admin']), updateExamSettings);
// Add route for proctoring signals
router.post('/proctoring-signals', protect, trackProctoringSignals, (req, res) => {
  res.status(200).json({ message: 'Proctoring signal logged successfully' });
});

export default router;
