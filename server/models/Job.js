import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    jobType: {
      type: String,
      enum: ['Full-Time', 'Internship'],
      default: 'Full-Time',
    },
    salary: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    minCgpa: {
      type: Number,
      default: 0,
    },
    allowedBranches: {
      type: [String],
      default: ['CSE', 'IT', 'ECE', 'EEE', 'ME', 'CE'],
    },
    maxBacklogs: {
      type: Number,
      default: 0,
    },
    deadline: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

const Job = mongoose.model('Job', jobSchema);

export default Job;
