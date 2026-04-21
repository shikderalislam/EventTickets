import mongoose from 'mongoose';

let isDatabaseConnected = false;

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    isDatabaseConnected = true;

    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    isDatabaseConnected = false;
    console.error(`Database connection failed: ${error.message}`);
    console.warn('Server running in offline auth fallback mode.');
    console.warn('If you use MongoDB Atlas, check the password, database name, and IP allow list.');
    return null;
  }
};

export const getDatabaseStatus = () => isDatabaseConnected && mongoose.connection.readyState === 1;

export default connectDB;
