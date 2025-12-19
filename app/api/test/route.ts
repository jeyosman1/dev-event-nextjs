import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";

import { NextResponse } from "next/server";

export async function GET() {
  await connectDB(); // establishes MongoDB connection
  const users = await User.find();
  // console.log(mongoose.connection.readyState);
  return new Response(JSON.stringify(users), { status: 200 });
}

// export async function POST(req: Request) {
//   await connectDB(); // establishes MongoDB connection
//   const body = await req.json();
//   const user = await User.create(body);
//   return new Response(JSON.stringify(user), { status: 200 });
// }

export async function POST(req: NextResponse) {
  await connectDB(); // establishes MongoDB connection
  
  const formData = await req.formData();
  const name = formData.get('name');
  const email = formData.get('email');
  
  const user = await User.create({ name, email });
  return new NextResponse((user), { status: 200 });
}