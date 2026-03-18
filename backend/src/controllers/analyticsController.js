import { Exam } from '../models/Exam.js';
import { Result } from '../models/Result.js';
import { User } from '../models/User.js';

export const getDashboardAnalytics = async (req, res) => {
  try {
    const totalExams = await Exam.countDocuments();
    const activeStudents = await User.countDocuments({ role: 'Student' });
    const totalResults = await Result.countDocuments();

    const passRate = totalResults > 0
      ? (await Result.countDocuments({ score: { $gte: 50 } })) / totalResults * 100
      : 0;

    return res.status(200).json({
      totalExams,
      activeStudents,
      passRate: passRate.toFixed(2),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch analytics', error: error.message });
  }
};

// Generate performance analytics
export const getPerformanceAnalytics = async (req, res) => {
  try {
    const totalExams = await Exam.countDocuments();
    const totalStudents = await User.countDocuments({ role: 'student' });
    const averageScore = await Result.aggregate([
      { $group: { _id: null, averageScore: { $avg: '$score' } } },
    ]);

    res.status(200).json({
      totalExams,
      totalStudents,
      averageScore: averageScore[0]?.averageScore || 0,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error generating analytics', error });
  }
};

// Add exam-wise stats
export const getExamWiseStats = async (req, res) => {
  try {
    const stats = await Result.aggregate([
      {
        $group: {
          _id: '$examId',
          averageScore: { $avg: '$score' },
          difficultyIndex: { $avg: '$difficulty' },
          discriminationIndex: { $avg: '$discrimination' },
        },
      },
    ]);

    res.status(200).json(stats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch exam-wise stats', error: error.message });
  }
};

// Add student performance tracking
export const getStudentPerformance = async (req, res) => {
  try {
    const studentId = req.params.studentId;

    const performance = await Result.find({ studentId })
      .populate('examId', 'title')
      .sort({ createdAt: -1 });

    res.status(200).json(performance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch student performance', error: error.message });
  }
};