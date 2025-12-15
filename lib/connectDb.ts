// Backwards-compatible wrapper around the new connection helper.
// Prefer importing `connectMongo` directly from `lib/mongodb` in new code.

import type mongoose from "mongoose";
import { connectMongo } from "./mongodb";

export default async function connectDb(): Promise<typeof mongoose> {
  return connectMongo();
}
