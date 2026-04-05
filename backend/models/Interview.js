import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema({
  applicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  questions: [{
    question: String,
    topic: String, // e.g., 'JavaScript', 'React', 'Database'
    difficulty: {
      type: String,
      enum: ['EASY', 'MEDIUM', 'HARD']
    }
  }],
  answers: [{
    questionIndex: Number,
    answer: String,
    isCorrect: Boolean,
    feedback: String,
    score: Number
  }],
  totalScore: Number, // 0-100
  status: {
    type: String,
    enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
    default: 'PENDING'
  },
  startedAt: Date,
  completedAt: Date,
  overallFeedback: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Interview', interviewSchema);
