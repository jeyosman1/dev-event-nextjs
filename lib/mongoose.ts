import mongoose, { type Mongoose } from "mongoose";

declare global {
  /**
   * Global cache that survives Next.js HMR in development.
   * In production, each server instance gets its own module scope anyway.
   */
  var __mongooseCache:
    | {
        conn: Mongoose | null;
        promise: Promise<Mongoose> | null;
      }
    | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Missing MONGODB_URI. Set it in .env.local (development) or your deployment environment.",
  );
}

// Initialize the global cache once.
const cache = (globalThis.__mongooseCache ??= { conn: null, promise: null });

/**
 * Connect to MongoDB using Mongoose.
 * - Caches the connection in development to prevent creating multiple connections during HMR.
 * - Returns the established Mongoose connection.
 */
export async function connectDB(): Promise<Mongoose> {
  // Fast path: reuse existing connection.
  if (cache.conn) return cache.conn;

  // Create the connection promise once; concurrent calls will await the same promise.
  if (!cache.promise) {
    cache.promise = mongoose
      .connect(MONGODB_URI, {
        // Avoid buffering in serverless/edge-like environments; fail fast if not connected.
        bufferCommands: false,
      })
      .then((m) => m);
  }

  cache.conn = await cache.promise;
  return cache.conn;
}

export default connectDB;
