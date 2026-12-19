import mongoose from 'mongoose';

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/placementhub';
  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

export default connectDB;
