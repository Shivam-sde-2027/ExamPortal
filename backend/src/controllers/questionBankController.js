import { QuestionBank } from '../models/QuestionBank.js';

export const createQuestion = async (req, res) => {
  try {
    const payload = req.body;
    const question = await QuestionBank.create({
      ...payload,
      createdBy: req.user._id
    });
    return res.status(201).json({ message: 'Question created', question });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const listQuestions = async (req, res) => {
  try {
    const {
      subject,
      topic,
      difficulty,
      bloomLevel,
      search,
      page = 1,
      limit = 20
    } = req.query;

    const query = {};
    if (subject) query.subject = subject;
    if (topic) query.topic = topic;
    if (difficulty) query.difficulty = difficulty;
    if (bloomLevel) query.bloomLevel = bloomLevel;
    if (search) {
      query.text = { $regex: search, $options: 'i' };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [items, total] = await Promise.all([
      QuestionBank.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      QuestionBank.countDocuments(query)
    ]);

    return res.status(200).json({
      questions: items,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit))
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getQuestion = async (req, res) => {
  try {
    const question = await QuestionBank.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    return res.status(200).json({ question });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateQuestion = async (req, res) => {
  try {
    const question = await QuestionBank.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    return res.status(200).json({ message: 'Question updated', question });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const deleteQuestion = async (req, res) => {
  try {
    const question = await QuestionBank.findByIdAndDelete(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    return res.status(200).json({ message: 'Question deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getRandomQuestions = async (req, res) => {
  try {
    const { count = 10, subject, topic, difficulty } = req.query;

    const match = {};
    if (subject) match.subject = subject;
    if (topic) match.topic = topic;
    if (difficulty) match.difficulty = difficulty;

    const pipeline = [{ $match: match }, { $sample: { size: Number(count) } }];

    const questions = await QuestionBank.aggregate(pipeline);

    return res.status(200).json({ questions });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
