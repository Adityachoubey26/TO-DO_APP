const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error('Database connection URI (MONGO_URI) is missing in environment configuration.');
    }
    
    console.log('Synchronizing connection to MongoDB Atlas...');
    const conn = await mongoose.connect(uri);
    console.log(`System connected to DB host: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Database core connection failure: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
