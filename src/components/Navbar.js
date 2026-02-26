'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  MenuFill,
  CloseFill,
  SearchLine,
  NotificationFill,
  UserFill,
  HomeFill,
  ArrowDropDownLine,
  SettingsFill,
  LogoutBoxRFill,
} from '@phyoofficial/phyo-icon-library';
import Avatar from './Avatar';

export default function Navbar({ user = null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Phyo</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {!user ? (
              <>
                <Link href="/influencer-search-results" className="flex items-center gap-1.5 text-gray-600 hover:text-violet-600 transition-colors text-sm font-medium">
                  <SearchLine className="w-4 h-4" />
                  Find Influencers
                </Link>
                <Link href="/privacy-policy" className="text-gray-600 hover:text-violet-600 transition-colors text-sm font-medium">
                  Privacy
                </Link>
                <Link href="/login" className="px-4 py-2 text-violet-600 border border-violet-600 rounded-lg hover:bg-violet-50 transition-colors text-sm font-medium">
                  Log In
                </Link>
                <Link href="/signup" className="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors text-sm font-medium">
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link href="/home" className="flex items-center gap-1.5 text-gray-600 hover:text-violet-600 transition-colors text-sm font-medium">
                  <HomeFill className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link href="/influencer-search-results" className="flex items-center gap-1.5 text-gray-600 hover:text-violet-600 transition-colors text-sm font-medium">
                  <SearchLine className="w-4 h-4" />
                  Discover
                </Link>
                <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-500">
                  <NotificationFill className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    <Avatar src={user.avatar} name={user.name} size="sm" />
                    <span className="text-gray-700 text-sm font-medium">{user.name}</span>
                    <ArrowDropDownLine className="w-4 h-4 text-gray-400" />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                      <Link href="/home" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                        <HomeFill className="w-4 h-4 text-gray-400" /> Dashboard
                      </Link>
                      <Link href="/details" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                        <SettingsFill className="w-4 h-4 text-gray-400" /> Profile
                      </Link>
                      <hr className="my-1 border-gray-100" />
                      <Link href="/logout" className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                        <LogoutBoxRFill className="w-4 h-4" /> Logout
                      </Link>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
          >
            {menuOpen ? <CloseFill className="w-6 h-6" /> : <MenuFill className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
          {!user ? (
            <>
              <Link href="/influencer-search-results" className="flex items-center gap-3 py-2 px-3 rounded-lg text-gray-600 hover:bg-gray-50">
                <SearchLine className="w-5 h-5" /> Find Influencers
              </Link>
              <Link href="/login" className="flex items-center gap-3 py-2 px-3 rounded-lg text-violet-600 font-medium hover:bg-violet-50">
                <UserFill className="w-5 h-5" /> Log In
              </Link>
              <Link href="/signup" className="flex items-center justify-center gap-2 py-2 px-3 bg-violet-600 text-white rounded-lg text-center font-medium mt-2">
                Sign Up Free
              </Link>
            </>
          ) : (
            <>
              <Link href="/home" className="flex items-center gap-3 py-2 px-3 rounded-lg text-gray-600 hover:bg-gray-50">
                <HomeFill className="w-5 h-5" /> Dashboard
              </Link>
              <Link href="/details" className="flex items-center gap-3 py-2 px-3 rounded-lg text-gray-600 hover:bg-gray-50">
                <SettingsFill className="w-5 h-5" /> Profile
              </Link>
              <Link href="/logout" className="flex items-center gap-3 py-2 px-3 rounded-lg text-red-600 hover:bg-red-50">
                <LogoutBoxRFill className="w-5 h-5" /> Logout
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
