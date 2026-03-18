import { Result } from '../models/Result.js';
import { Exam } from '../models/Exam.js';
import { auditLogger } from '../middleware/auditLogger.js';

export const submitExam = async (req, res) => {
  try {
    const { examId, answers } = req.body;

    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    let score = 0;
    let totalMarks = 0;

    const answerDocs = (answers || [])
      .map((ans) => {
        const question = exam.questions.id(ans.questionId);
        if (!question) return null;

        const correctIndexes = question.correctOptionIndexes || [];
        const isCorrect = correctIndexes.includes(ans.selectedOptionIndex);
        const marks = typeof question.marks === 'number' ? question.marks : 1;
        const negative = typeof question.negativeMarks === 'number' ? question.negativeMarks : 0;

        if (isCorrect) {
          score += marks;
        } else if (negative > 0) {
          score -= negative;
        }

        totalMarks += marks;

        return {
          questionId: question._id,
          selectedOptionIndex: ans.selectedOptionIndex,
          isCorrect
        };
      })
      .filter(Boolean);

    const result = await Result.create({
      user: req.user._id,
      exam: exam._id,
      answers: answerDocs,
      score,
      totalMarks,
      completedAt: new Date()
    });

    return res.status(201).json({ message: 'Exam submitted', result });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getMyResults = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user._id })
      .populate('exam', 'title description durationMinutes')
      .sort({ createdAt: -1 });

    return res.status(200).json({ results });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const gradeExamManually = async (req, res) => {
  try {
    const { resultId } = req.params;
    const { manualScores, comments } = req.body;

    const result = await Result.findById(resultId);
    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    // Update scores and comments for each answer
    result.answers.forEach((answer) => {
      if (manualScores[answer.questionId]) {
        answer.manualScore = manualScores[answer.questionId];
        answer.comment = comments[answer.questionId] || '';
      }
    });

    // Recalculate total score
    result.score = result.answers.reduce((sum, ans) => sum + (ans.manualScore || 0), 0);

    await result.save();

    // Log the manual grading action
    auditLogger('Manual Grading', req.user._id, { resultId, manualScores });

    return res.status(200).json({ message: 'Exam graded successfully', result });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Allow students to review their answers post-exam
export const reviewAnswers = async (req, res) => {
  try {
    const { examId } = req.params;
    const userId = req.user.id;

    const result = await Result.findOne({ exam: examId, user: userId }).populate('exam', 'title');

    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    res.status(200).json({
      examTitle: result.exam.title,
      answers: result.answers,
      score: result.score,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching review data', error });
  }
};

