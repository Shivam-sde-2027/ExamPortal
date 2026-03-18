import mongoose from 'mongoose';

const questionBankSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    type: {
      type: String,
      enum: ['MCQ_SINGLE', 'MCQ_MULTI', 'TRUE_FALSE', 'SHORT_ANSWER', 'LONG_ANSWER', 'CODE'],
      required: true
    },
    options: [{ type: String }], // for MCQ / TRUE_FALSE
    correctOptionIndexes: [{ type: Number }], // one or more correct options
    correctTextAnswer: { type: String }, // for short/long answers (optional, for auto-check)
    subject: { type: String, required: true },
    topic: { type: String },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium'
    },
    bloomLevel: {
      type: String,
      enum: ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'],
      default: 'Understand'
    },
    tags: [{ type: String }],
    marks: { type: Number, default: 1 },
    negativeMarks: { type: Number, default: 0 },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

export const QuestionBank = mongoose.model('QuestionBank', questionBankSchema);

