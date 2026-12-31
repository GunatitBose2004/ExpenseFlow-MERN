const mongoose = require("mongoose");

/**
 * Connect to MongoDB using the MONGO_URI from the environment.
 * Exits the process on failure so the server never runs "half up".
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error(
      "MongoDB connection error: MONGO_URI is not set. Add it to backend/.env"
    );
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
