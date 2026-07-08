require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("../src/config/db");
const Title = require("../src/models/Title");

/**
 * Seeds MongoDB with the cleaned dataset produced by
 * data-processing/clean_netflix_data.py. Run with: npm run seed
 * Requires a real MONGODB_URI in .env.
 */
async function seed() {
  await connectDB();

  const dataPath = path.join(__dirname, "..", "data", "netflix_processed.json");
  const records = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

  console.log(`Seeding ${records.length} titles...`);
  await Title.deleteMany({});
  await Title.insertMany(records, { ordered: false });

  const count = await Title.countDocuments();
  console.log(`✅ Seed complete. ${count} documents in 'titles' collection.`);

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
