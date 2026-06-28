import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Create a successful response
    const response = NextResponse.json(
      { message: 'Logged out successfully' }, 
      { status: 200 }
    );

    // Destroy the cookie by setting its expiration date to the past (age 0)
    response.cookies.set('token', '', {
      httpOnly: true,
      expires: new Date(0), 
      path: '/',
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to logout' }, 
      { status: 500 }
    );
  }
}