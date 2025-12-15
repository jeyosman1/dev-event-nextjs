import { NextRequest, NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Book from "@/models/books";

export async function GET() {
  await connectMongo();

  const books = await Book.find({}).lean();

  return NextResponse.json({
    success: true,
    books,
  });
}

export async function POST(request: NextRequest) {
  try {
    await connectMongo();

    const body: unknown = await request.json();
    const data = body as Partial<{
      title: string;
      author: string;
      price: number;
      coverImage?: string;
    }>;

    const book = await Book.create({
      title: data.title,
      author: data.author,
      price: data.price,
      coverImage: data.coverImage,
    });

    return NextResponse.json({
      success: true,
      book,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
