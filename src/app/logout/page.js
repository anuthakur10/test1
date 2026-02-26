'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { LogoutBoxRFill, HomeFill, LoginBoxFill } from '@phyoofficial/phyo-icon-library';
import { useAuth } from '@/context/AuthContext';

export default function LogoutPage() {
  const { logout, user } = useAuth();

  useEffect(() => {
    // Auto-logout after 3 seconds if still logged in
    const timer = setTimeout(() => {
      if (user) logout();
    }, 3000);
    return () => clearTimeout(timer);
  }, [user, logout]);

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-pink-500 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-base">P</span>
          </div>
          <span className="font-bold text-2xl text-gray-900">Phyo</span>
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <LogoutBoxRFill className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign out</h1>
          <p className="text-gray-500 text-sm mb-8">
            Are you sure you want to sign out of your account?
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
            >
              <LogoutBoxRFill className="w-4 h-4" /> Yes, Sign Out
            </button>
            <Link href="/home" className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition-colors text-sm">
              <HomeFill className="w-4 h-4" /> Go to Dashboard
            </Link>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <Link href="/login" className="flex items-center justify-center gap-2 text-sm text-violet-600 hover:text-violet-700">
              <LoginBoxFill className="w-4 h-4" /> Sign in with different account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
