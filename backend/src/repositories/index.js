const mongoose = require("mongoose");
const connectDB = require("../config/db");
const MongoRepository = require("./MongoRepository");
const MemoryRepository = require("./MemoryRepository");

let repositoryInstance = null;

/**
 * initRepository
 * ---------------
 * Decides which data layer backs the API:
 *   DATA_SOURCE=mongo   -> force MongoDB (throws if connection fails)
 *   DATA_SOURCE=memory  -> force in-memory JSON store (demo mode)
 *   DATA_SOURCE=auto    -> try MongoDB, fall back to memory on failure
 * Called once at server startup; the resolved instance is reused
 * across all requests via getRepository().
 */
async function initRepository() {
  const mode = (process.env.DATA_SOURCE || "auto").toLowerCase();

  if (mode === "memory") {
    repositoryInstance = new MemoryRepository();
    return repositoryInstance;
  }

  try {
    await connectDB();
    repositoryInstance = new MongoRepository();
    console.log("🗄️  Data source: MongoDB");
  } catch (err) {
    if (mode === "mongo") {
      throw err; // explicit mongo mode requested — don't silently fall back
    }
    console.warn(`⚠️  MongoDB unavailable (${err.message}). Falling back to in-memory data store.`);
    repositoryInstance = new MemoryRepository();
  }

  return repositoryInstance;
}

function getRepository() {
  if (!repositoryInstance) {
    throw new Error("Repository not initialized. Call initRepository() at server startup first.");
  }
  return repositoryInstance;
}

module.exports = { initRepository, getRepository };
