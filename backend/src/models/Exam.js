import mongoose from 'mongoose';

const examSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  durationMinutes: { type: Number, required: true },
  // questions selected from QuestionBank at exam generation time
  questions: [
    {
      questionRef: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'QuestionBank'
      },
      // snapshot fields (in case bank question changes later)
      text: { type: String, required: true },
      type: {
        type: String,
        enum: ['MCQ_SINGLE', 'MCQ_MULTI', 'TRUE_FALSE', 'SHORT_ANSWER', 'LONG_ANSWER', 'CODE'],
        required: true
      },
      options: [{ type: String }],
      correctOptionIndexes: [{ type: Number }],
      marks: { type: Number, default: 1 },
      negativeMarks: { type: Number, default: 0 }
    }
  ],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: { type: Boolean, default: true },
  // scheduling & availability
  startTime: { type: Date },
  endTime: { type: Date },
  maxAttemptsPerStudent: { type: Number, default: 1 },
  // group/course access (to be implemented later)
  allowedGroups: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Group'
    }
  ],
  // randomization config
  shuffleQuestions: { type: Boolean, default: true },
  shuffleOptions: { type: Boolean, default: true },
  randomQuestionCount: { type: Number }, // if set, draw this many from bank
  settings: {
    timeLimit: { type: Number, default: 60 }, // in minutes
    randomizeQuestions: { type: Boolean, default: false },
    gradingScheme: { type: String, enum: ['standard', 'custom'], default: 'standard' }
  }
}, { timestamps: true });

export const Exam = mongoose.model('Exam', examSchema);

