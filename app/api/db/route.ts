import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";

export async function GET() {
  await connectMongo();

  return NextResponse.json({
    message: "connected successfully",
  });
}
