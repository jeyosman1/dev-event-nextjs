import mongoose, { type Mongoose } from "mongoose";

type MongooseCache = { 
  conn: Mongoose | null; 
  promise: Promise<Mongoose> | null 
};

declare global {
  var __mongooseCache:
    | { conn: Mongoose | null; promise: Promise<Mongoose> | null }
    | undefined;
}

const MONGODB_URI: string = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error(
    "Missing MONGODB_URI. Please define it in .env.local or your deployment environment."
  );
}

const cache = (globalThis.__mongooseCache ??= { conn: null, promise: null });

export async function connectDB(): Promise<typeof mongoose> {
  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(MONGODB_URI, { bufferCommands: false })
      .then((m) => m);
  }

  cache.conn = await cache.promise;
  return cache.conn;
}

export default connectDB;