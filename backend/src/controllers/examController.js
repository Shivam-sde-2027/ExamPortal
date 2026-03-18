import { Exam } from '../models/Exam.js';
import { Result } from '../models/Result.js';
import { auditLogger } from '../middleware/auditLogger.js';

export const createExam = async (req, res) => {
  try {
    const {
      title,
      description,
      durationMinutes,
      questions,
      startTime,
      endTime,
      maxAttemptsPerStudent,
      shuffleQuestions,
      shuffleOptions,
      randomQuestionCount
    } = req.body;

    if (!title || !durationMinutes || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const normalizedQuestions = questions.map((q) => ({
      questionRef: q.questionRef || null,
      text: q.text,
      type: q.type || 'MCQ_SINGLE',
      options: q.options || [],
      correctOptionIndexes: q.correctOptionIndexes ??
        (typeof q.correctOptionIndex === 'number' ? [q.correctOptionIndex] : []),
      marks: typeof q.marks === 'number' ? q.marks : 1,
      negativeMarks: typeof q.negativeMarks === 'number' ? q.negativeMarks : 0
    }));

    const exam = await Exam.create({
      title,
      description,
      durationMinutes,
      questions: normalizedQuestions,
      createdBy: req.user._id,
      startTime,
      endTime,
      maxAttemptsPerStudent,
      shuffleQuestions,
      shuffleOptions,
      randomQuestionCount
    });

    // Log the exam creation action
    auditLogger('Exam Created', req.user._id, { examId: exam._id, title });

    return res.status(201).json({ message: 'Exam created', exam });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getExams = async (req, res) => {
  try {
    const exams = await Exam.find({ isActive: true }).select('-questions.correctOptionIndexes');
    return res.status(200).json({ exams });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getExamById = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    // Enforce scheduling
    const now = new Date();
    if (exam.startTime && now < exam.startTime) {
      return res.status(403).json({ message: 'Exam has not started yet' });
    }
    if (exam.endTime && now > exam.endTime) {
      return res.status(403).json({ message: 'Exam has ended' });
    }

    // Enforce group access
    if (exam.allowedGroups.length > 0 && !exam.allowedGroups.includes(req.user.groupId)) {
      return res.status(403).json({ message: 'You do not have access to this exam' });
    }

    // Enforce attempt limits
    const userAttempts = await Result.countDocuments({ user: req.user._id, exam: exam._id });
    if (userAttempts >= exam.maxAttemptsPerStudent) {
      return res.status(403).json({ message: 'Maximum attempts reached' });
    }

    return res.status(200).json({ exam });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateExam = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedExam = await Exam.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedExam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    res.status(200).json(updatedExam);
  } catch (error) {
    res.status(500).json({ message: 'Error updating exam', error });
  }
};

// Live monitoring for ongoing exams
export const monitorExam = (req, res) => {
  const { examId } = req.params;
  res.status(200).json({ message: 'Monitoring started for exam', examId });
};

// Update exam settings
export const updateExamSettings = async (req, res) => {
  try {
    const { id } = req.params;
    const { settings } = req.body;

    const updatedExam = await Exam.findByIdAndUpdate(id, { settings }, { new: true });

    if (!updatedExam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    res.status(200).json({ message: 'Exam settings updated', updatedExam });
  } catch (error) {
    res.status(500).json({ message: 'Error updating exam settings', error });
  }
};


