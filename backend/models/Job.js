import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  posterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  requiredSkills: [String],
  salary: String,
  location: String,
  jobType: {
    type: String,
    enum: ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERN'],
    default: 'FULL_TIME'
  },
  experience: String,
  applicationDeadline: Date,
  status: {
    type: String,
    enum: ['OPEN', 'CLOSED', 'FILLED'],
    default: 'OPEN'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Job', jobSchema);
