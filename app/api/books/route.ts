import React from 'react'
import { NextRequest, NextResponse } from "next/server";
import connectDb from '@/lib/connectDb';
import Book from '@/models/books';

export async function GET() {
  await connectDb();
  const books = await Book.find({});

  return NextResponse.json({ 
    success: true,
    books 
  });
}
export async function POST(request: NextRequest) {
 try {
  await connectDb();
  const body = await request.json();
  const book = await Book.create(
    {
      title: body.title,
      author: body.author,
      price: body.price,
      coverImage: body.coverImage
    });
  return NextResponse.json({ 
    success: true,
      book
   });
 } catch (error) {
  console.log(error);
  return NextResponse.json({ 
    success: false,
    error
  });
 }
}

