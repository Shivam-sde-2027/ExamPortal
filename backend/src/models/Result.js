import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    selectedOptionIndex: { type: Number, required: true },
    isCorrect: { type: Boolean, default: false }
  },
  { _id: false }
);

const resultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    exam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Exam',
      required: true
    },
    answers: [answerSchema],
    score: { type: Number, default: 0 },
    totalMarks: { type: Number, default: 0 },
    startedAt: { type: Date },
    completedAt: { type: Date }
  },
  { timestamps: true }
);

resultSchema.methods.calculateScore = function (exam) {
  // Placeholder for future calculation logic
};

export const Result = mongoose.model('Result', resultSchema);

