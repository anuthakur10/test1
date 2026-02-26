'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  UserFill,
  BriefcaseFill,
  BarChartFill,
  CoinFill,
  SearchFill,
  ArrowRightLine,
  StarFill,
  LineChartFill,
  NotificationFill,
  HomeFill,
} from '@phyoofficial/phyo-icon-library';
import Navbar from '@/components/Navbar';
import StatsCard from '@/components/StatsCard';
import { useAuth } from '@/context/AuthContext';

const roleStats = {
  admin: [
    { title: 'Total Users', value: '12,847', change: 8, Icon: UserFill, color: 'violet' },
    { title: 'Active Campaigns', value: '3,291', change: 12, Icon: BriefcaseFill, color: 'pink' },
    { title: 'Platform Revenue', value: '$284K', change: 22, Icon: CoinFill, color: 'green' },
    { title: 'Avg. Engagement', value: '5.4%', change: 3, Icon: BarChartFill, color: 'blue' },
  ],
  brand: [
    { title: 'Active Campaigns', value: '4', change: 25, Icon: BriefcaseFill, color: 'violet' },
    { title: 'Influencers Hired', value: '18', change: 50, Icon: UserFill, color: 'pink' },
    { title: 'Total Reach', value: '2.4M', change: 34, Icon: BarChartFill, color: 'blue' },
    { title: 'Total Spend', value: '$12,400', change: -5, Icon: CoinFill, color: 'green' },
  ],
  influencer: [
    { title: 'Active Campaigns', value: '3', change: 50, Icon: BriefcaseFill, color: 'violet' },
    { title: 'Total Followers', value: '125K', change: 8, Icon: UserFill, color: 'pink' },
    { title: 'Avg. Engagement', value: '4.2%', change: 12, Icon: BarChartFill, color: 'blue' },
    { title: 'This Month Earnings', value: '$3,200', change: 28, Icon: CoinFill, color: 'green' },
  ],
};

const quickActions = {
  admin: [
    { label: 'View All Users', href: '/admin', Icon: UserFill },
    { label: 'Platform Analytics', href: '/admin', Icon: BarChartFill },
    { label: 'Browse Influencers', href: '/influencer-search-results', Icon: SearchFill },
  ],
  brand: [
    { label: 'Find Influencers', href: '/influencer-search-results', Icon: SearchFill },
    { label: 'Brand Dashboard', href: '/brand', Icon: BriefcaseFill },
    { label: 'View Analytics', href: '/brand', Icon: BarChartFill },
  ],
  influencer: [
    { label: 'My Dashboard', href: '/influencer', Icon: HomeFill },
    { label: 'View Campaigns', href: '/influencer', Icon: BriefcaseFill },
    { label: 'My Earnings', href: '/influencer', Icon: CoinFill },
  ],
};

export default function HomePage() {
  const { user } = useAuth();
  const role = user?.role || 'brand';
  const stats = roleStats[role] || roleStats.brand;
  const actions = quickActions[role] || quickActions.brand;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Good day, {user?.name?.split(' ')[0] || 'there'} 👋
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Here&apos;s what&apos;s happening with your account today.
            </p>
          </div>
          <Link
            href={`/${role}`}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            Go to Dashboard <ArrowRightLine className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((s) => (
            <StatsCard key={s.title} {...s} />
          ))}
        </div>

        {/* Quick Actions + Recent */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {actions.map(({ label, href, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-violet-50 transition-colors group"
                >
                  <div className="w-9 h-9 bg-violet-100 rounded-lg flex items-center justify-center group-hover:bg-violet-200 transition-colors">
                    <Icon className="w-5 h-5 text-violet-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-violet-700">{label}</span>
                  <ArrowRightLine className="w-4 h-4 text-gray-300 group-hover:text-violet-500 ml-auto" />
                </Link>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Recent Activity</h2>
              <NotificationFill className="w-5 h-5 text-violet-500" />
            </div>
            <div className="space-y-3">
              {[
                { icon: StarFill, color: 'text-yellow-500 bg-yellow-50', text: 'New influencer match found for your campaign', time: '2 min ago' },
                { icon: BriefcaseFill, color: 'text-violet-600 bg-violet-50', text: 'Campaign "Summer Collection" updated successfully', time: '1 hr ago' },
                { icon: UserFill, color: 'text-blue-500 bg-blue-50', text: 'Sarah Johnson accepted your collaboration invite', time: '3 hrs ago' },
                { icon: CoinFill, color: 'text-green-500 bg-green-50', text: 'Payment of $1,200 processed successfully', time: 'Yesterday' },
              ].map(({ icon: Icon, color, text, time }, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${color.split(' ')[1]}`}>
                    <Icon className={`w-5 h-5 ${color.split(' ')[0]}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700">{text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
