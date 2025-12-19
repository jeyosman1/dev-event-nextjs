import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Event } from '@/database'; 
export async function GET(request: NextRequest) {
  await connectDB();
  const events = await Event.find();
  return NextResponse.json(events);
}

export async function POST(request: NextRequest) {
  await connectDB();
  const data = await request.json();
  const newEvent = await Event.create(data);
  return NextResponse.json(newEvent, { status: 201 });
}


export async function GET(request: NextRequest) {
  await connectDB();
  const events = await Event.find();
  return NextResponse.json(events);
}

export async function POST(request: NextRequest) {
  await connectDB();
  const data = await request.json();
  const newEvent = await Event.create(data);
  return NextResponse.json(newEvent, { status: 201 });
}

