import express from 'express';
import { submitExam, getMyResults, gradeExamManually, reviewAnswers } from '../controllers/resultController.js';
import { protect, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/submit', protect, requireRole('Student'), submitExam);
router.get('/my', protect, requireRole('Student'), getMyResults);
router.put('/:resultId/grade', protect, requireRole(['Admin']), gradeExamManually);
router.get('/:examId/review', protect, reviewAnswers);

export default router;

