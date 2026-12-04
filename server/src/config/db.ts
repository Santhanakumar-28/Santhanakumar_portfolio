import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio_db';
    const conn = await mongoose.connect(mongoUri);
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);

    // Used by controllers to decide between real DB and mock responses
    process.env.DB_CONNECTED = 'true';
  } catch (error) {
    console.error(`[Database Error] Failed to connect:`, error);

    // Do not crash the server when MongoDB is unavailable.
    // Controllers will fall back to mock/in-memory data.
    process.env.DB_CONNECTED = 'false';
  }
};

