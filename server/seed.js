import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import jobsData from './data/jobsData.js';
import Job from './models/Job.js';

dotenv.config();

async function seedJobs() {
  await connectDB();

  const existingCount = await Job.countDocuments();
  if (existingCount > 0) {
    console.log(`Jobs collection already has ${existingCount} jobs. Skipping seed.`);
    await mongoose.disconnect();
    return;
  }

  const jobsToInsert = jobsData.map(({ id, ...rest }) => rest);
  await Job.insertMany(jobsToInsert);

  console.log(`Seeded ${jobsToInsert.length} sample jobs into MongoDB.`);
  await mongoose.disconnect();
}

seedJobs();
