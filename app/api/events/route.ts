import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));

    const client = await clientPromise;
    const db = client.db();

    // Example insert (adjust fields/collection name to your app)
    const result = await db.collection("events").insertOne({
      ...body,
      createdAt: new Date(),
    });

    return NextResponse.json({ ok: true, id: result.insertedId });
  } catch (e) {
    console.log(e);
    return NextResponse.json(
      {
        message: "Event creation failed",
        error: e instanceof Error ? e.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
