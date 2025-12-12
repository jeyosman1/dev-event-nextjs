import { MongoClient } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error(
    "Missing MONGODB_URI. Set it in .env.local (development) or your deployment environment.",
  );
}

let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  // In development, use a global variable so the connection is preserved across HMR.
  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production, it's fine to create a new client per server instance.
  const client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default clientPromise;

export async function getMongoDb(dbName?: string) {
  const client = await clientPromise;
  return client.db(dbName);
}
