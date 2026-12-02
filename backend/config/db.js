const dns = require('dns');
const mongoose = require('mongoose');

let memoryServer = null;

/**
 * Connects to MongoDB using MONGO_URI.
 * If local MongoDB is unavailable and USE_MEMORY_DB_FALLBACK=true,
 * falls back to an in-memory MongoDB instance for local development/testing.
 */
async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (mongoUri && mongoUri !== 'memory') {
    if (mongoUri.startsWith('mongodb+srv://')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
    try {
      const conn = await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 10000,
      });
      console.log(`MongoDB connected: ${conn.connection.host}`);
      return { isMemory: false };
    } catch (err) {
      if (process.env.USE_MEMORY_DB_FALLBACK !== 'true') {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
      }
      console.warn(
        `Local MongoDB unavailable (${err.message}). Starting in-memory MongoDB fallback...`
      );
    }
  }

  const { MongoMemoryServer } = require('mongodb-memory-server');
  memoryServer = await MongoMemoryServer.create();
  const uri = memoryServer.getUri();
  const conn = await mongoose.connect(uri);
  console.log(`In-memory MongoDB started: ${conn.connection.host}`);
  return { isMemory: true };
}

async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
}

module.exports = { connectDB, disconnectDB };
