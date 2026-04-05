import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  resumeId: mongoose.Schema.Types.ObjectId,
  status: {
    type: String,
    enum: ['APPLIED', 'UNDER_REVIEW', 'INTERVIEWED', 'SHORTLISTED', 'REJECTED'],
    default: 'APPLIED'
  },
  appliedAt: {
    type: Date,
    default: Date.now
  },
  interviewId: mongoose.Schema.Types.ObjectId,
  rejectionReason: String,
  matchScore: Number // percentage match with job requirements
});

export default mongoose.model('Application', applicationSchema);
