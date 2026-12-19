import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },
    rollNumber: {
      type: String,
      default: '',
    },
    branch: {
      type: String,
      default: 'CSE',
    },
    cgpa: {
      type: Number,
      default: 0,
    },
    backlogs: {
      type: Number,
      default: 0,
    },
    skills: {
      type: [String],
      default: [],
    },
    resumeLink: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

export default User;
