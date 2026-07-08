const mongoose = require("mongoose");

/**
 * Establishes the MongoDB connection. Called only when DATA_SOURCE
 * resolves to "mongo" (see repositories/index.js).
 */
async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes("<user>")) {
    throw new Error("MONGODB_URI is not configured with real credentials.");
  }

  mongoose.connection.on("connected", () =>
    console.log("✅ MongoDB connected:", mongoose.connection.name)
  );
  mongoose.connection.on("error", (err) =>
    console.error("❌ MongoDB connection error:", err.message)
  );

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 8000,
  });
}

module.exports = connectDB;
