import mongoose, { type Mongoose } from "mongoose";

declare global {
  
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

export async function connectDB(): Promise<Mongoose> {
  // Fast path: reuse existing connection.
  if (cache.conn) return cache.conn;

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
