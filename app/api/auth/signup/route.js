import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    await connectDB();
    const { fullName, email, password } = await req.json();

    // 1. Validate inputs
    if (!fullName || !email || !password) {
      return NextResponse.json({ message: 'All fields are required.' }, { status: 400 });
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: 'User with this email already exists.' }, { status: 409 });
    }

    // 3. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Create and save the new user
    await User.create({
      fullName,
      email,
      password: hashedPassword,
    });

    return NextResponse.json({ message: 'User registered successfully!' }, { status: 201 });
  } catch (error) {
    // Add this line to print the real error to your VS Code terminal!
    console.error("SIGNUP CRASH REASON:", error); 
    
    return NextResponse.json(
      { message: 'An error occurred during registration.', error: error.message }, 
      { status: 500 }
    );
  }
}