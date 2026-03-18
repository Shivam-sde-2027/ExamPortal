import express from 'express';
import { getDashboardAnalytics, getPerformanceAnalytics, getExamWiseStats, getStudentPerformance } from '../controllers/analyticsController.js';
import { protect, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', protect, requireRole(['Admin']), getDashboardAnalytics);
// Route for performance analytics
router.get('/performance', protect, getPerformanceAnalytics);
// Add route for exam-wise stats
router.get('/exam-stats', protect, requireRole(['Admin']), getExamWiseStats);
// Add route for student performance tracking
router.get('/student-performance/:studentId', protect, requireRole(['Admin', 'Instructor']), getStudentPerformance);

export default router;