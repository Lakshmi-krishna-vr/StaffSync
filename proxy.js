import { NextResponse } from 'next/server';

export function proxy(req) {
  // 1. Grab the token from the browser cookies
  const token = req.cookies.get('token')?.value;
  const { pathname } = req.nextUrl;

  // 2. If trying to access the dashboard WITHOUT a token, kick back to login
  if (pathname.startsWith('/dashboard') && !token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // 3. If trying to access login/signup WITH a token, send straight to dashboard
  if ((pathname === '/login' || pathname === '/signup') && token) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  // 4. Otherwise, let them proceed normally
  return NextResponse.next();
}

// 5. Tell Next.js which routes this file should watch
export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};
