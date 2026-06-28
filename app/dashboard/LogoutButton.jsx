"use client";

import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      // 1. Call the backend to destroy the cookie
      await fetch('/api/auth/logout', { method: 'POST' });
      
      // 2. Refresh the router to update Next.js internal state
      router.refresh(); 
      
      // 3. Send the user back to the login page
      router.push('/login');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <button 
      onClick={handleLogout}
      className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition-colors"
    >
      Log Out
    </button>
  );
}