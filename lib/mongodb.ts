import mongoose from "mongoose";

// MongoDB connection string (server-only). Put this in .env.local:
// MONGODB_URI="mongodb+srv://..."
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI in environment variables");
}

// In development, Next.js hot-reloads modules frequently. This cache keeps a single
// connection/promise across reloads to avoid opening many connections.
type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var _mongoose: MongooseCache | undefined;
}

const globalForMongoose = globalThis as unknown as { _mongoose?: MongooseCache };
const cached: MongooseCache = globalForMongoose._mongoose ?? { conn: null, promise: null };

if (!globalForMongoose._mongoose) {
  globalForMongoose._mongoose = cached;
}

/**
 * Connect to MongoDB via Mongoose.
 * Reuses the same connection across requests and across dev hot-reloads.
 */
export async function connectMongo(): Promise<typeof mongoose> {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // If the initial connection fails, allow retries on the next call.
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
