import express from 'express';
import {
  createQuestion,
  listQuestions,
  getQuestion,
  updateQuestion,
  deleteQuestion,
  getRandomQuestions
} from '../controllers/questionBankController.js';
import { protect, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Admin / Instructor only for write operations
router.post('/', protect, requireRole(['Admin']), createQuestion);
router.get('/', protect, requireRole(['Admin']), listQuestions);
router.get('/random', protect, requireRole(['Admin']), getRandomQuestions);
router.get('/:id', protect, requireRole(['Admin']), getQuestion);
router.put('/:id', protect, requireRole(['Admin']), updateQuestion);
router.delete('/:id', protect, requireRole(['Admin']), deleteQuestion);

export default router;
