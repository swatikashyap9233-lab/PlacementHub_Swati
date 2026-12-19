import bcrypt from 'bcryptjs';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import User from '../models/User.js';
import { createToken } from '../utils/auth.js';

function formatUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    rollNumber: user.rollNumber || '',
    branch: user.branch || 'CSE',
    cgpa: user.cgpa ?? 0,
    backlogs: user.backlogs ?? 0,
    skills: user.skills || [],
    resumeLink: user.resumeLink || '',
  };
}

function formatJob(job) {
  return {
    id: job._id.toString(),
    company: job.company,
    role: job.role,
    jobType: job.jobType,
    salary: job.salary,
    location: job.location,
    minCgpa: job.minCgpa,
    allowedBranches: job.allowedBranches,
    maxBacklogs: job.maxBacklogs,
    deadline: job.deadline || '',
    description: job.description || '',
  };
}

function formatApplication(application) {
  return {
    id: application._id.toString(),
    job: formatJob(application.job),
    status: application.status,
    appliedAt: new Date(application.createdAt).toLocaleDateString(),
  };
}

function requireAuth(context) {
  if (!context.user) {
    throw new Error('Authentication required. Please log in.');
  }
  return context.user;
}

function requireAdmin(context) {
  const user = requireAuth(context);
  if (user.role !== 'admin') {
    throw new Error('Only placement coordinators (admin) can perform this action.');
  }
  return user;
}

const rootResolvers = {
  me: async (_, context) => {
    const user = requireAuth(context);
    return formatUser(user);
  },

  jobs: async () => {
    const jobs = await Job.find().sort({ createdAt: -1 });
    return jobs.map(formatJob);
  },

  myApplications: async (_, context) => {
    const user = requireAuth(context);
    const applications = await Application.find({ student: user._id })
      .populate('job')
      .sort({ createdAt: -1 });

    return applications
      .filter((app) => app.job)
      .map(formatApplication);
  },

  register: async ({ name, email, password, role }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      throw new Error('An account with this email already exists.');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userRole = role === 'admin' ? 'admin' : 'student';

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: userRole,
    });

    const token = createToken(user);
    return { token, user: formatUser(user) };
  },

  login: async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      throw new Error('Invalid email or password.');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid email or password.');
    }

    const token = createToken(user);
    return { token, user: formatUser(user) };
  },

  updateProfile: async (args, context) => {
    const user = requireAuth(context);

    const updated = await User.findByIdAndUpdate(
      user._id,
      {
        name: args.name.trim(),
        rollNumber: args.rollNumber || '',
        branch: args.branch || 'CSE',
        cgpa: args.cgpa ?? 0,
        backlogs: args.backlogs ?? 0,
        skills: args.skills || [],
        resumeLink: args.resumeLink || '',
      },
      { returnDocument: 'after' }
    );

    return formatUser(updated);
  },

  applyToJob: async ({ jobId }, context) => {
    const user = requireAuth(context);
    const job = await Job.findById(jobId);

    if (!job) {
      throw new Error('Job not found.');
    }

    const existing = await Application.findOne({
      student: user._id,
      job: job._id,
    });

    if (existing) {
      throw new Error('You have already applied for this job.');
    }

    const application = await Application.create({
      student: user._id,
      job: job._id,
      status: 'Applied',
    });

    const populated = await application.populate('job');
    return formatApplication(populated);
  },

  withdrawApplication: async ({ applicationId }, context) => {
    const user = requireAuth(context);
    const deleted = await Application.findOneAndDelete({
      _id: applicationId,
      student: user._id,
    });

    return Boolean(deleted);
  },

  createJob: async (args, context) => {
    const admin = requireAdmin(context);

    if (!args.company.trim() || !args.role.trim() || !args.salary.trim() || !args.location.trim()) {
      throw new Error('Company, role, salary, and location are required.');
    }

    const job = await Job.create({
      company: args.company.trim(),
      role: args.role.trim(),
      jobType: args.jobType === 'Internship' ? 'Internship' : 'Full-Time',
      salary: args.salary.trim(),
      location: args.location.trim(),
      minCgpa: args.minCgpa,
      allowedBranches:
        args.allowedBranches.length > 0 ? args.allowedBranches : ['CSE'],
      maxBacklogs: args.maxBacklogs,
      deadline: args.deadline || '',
      description: args.description || '',
      createdBy: admin._id,
    });

    return formatJob(job);
  },

  deleteJob: async ({ jobId }, context) => {
    requireAdmin(context);

    const deleted = await Job.findByIdAndDelete(jobId);
    if (!deleted) {
      return false;
    }

    await Application.deleteMany({ job: jobId });
    return true;
  },
};

export default rootResolvers;
