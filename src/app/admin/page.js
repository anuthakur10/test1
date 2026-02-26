'use client';

import Link from 'next/link';
import {
  UserFill,
  BriefcaseFill,
  CoinFill,
  BarChartFill,
  GroupFill,
  VerifiedBadgeFill,
  ArrowRightLine,
  LineChartFill,
  SearchFill,
  NotificationFill,
} from '@phyoofficial/phyo-icon-library';
import StatsCard from '@/components/StatsCard';
import Avatar from '@/components/Avatar';

const recentUsers = [
  { name: 'Sarah Johnson', role: 'influencer', joined: '2 min ago', status: 'active' },
  { name: 'TechBrand Co.', role: 'brand', joined: '15 min ago', status: 'pending' },
  { name: 'Mike Chen', role: 'influencer', joined: '1 hr ago', status: 'active' },
  { name: 'StyleHouse', role: 'brand', joined: '3 hrs ago', status: 'active' },
  { name: 'Emma Williams', role: 'influencer', joined: '5 hrs ago', status: 'active' },
];

export default function AdminDashboard() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Platform overview & management</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/influencer-search-results" className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 hover:border-violet-300 hover:text-violet-600 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors">
            <SearchFill className="w-4 h-4" /> Browse Influencers
          </Link>
          <button className="relative p-2.5 bg-white border border-gray-200 rounded-xl hover:border-violet-300 transition-colors">
            <NotificationFill className="w-5 h-5 text-gray-500" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatsCard title="Total Users" value="12,847" change={8} Icon={GroupFill} color="violet" />
        <StatsCard title="Verified Influencers" value="8,234" change={12} Icon={VerifiedBadgeFill} color="blue" />
        <StatsCard title="Active Campaigns" value="3,291" change={22} Icon={BriefcaseFill} color="pink" />
        <StatsCard title="Platform Revenue" value="$284K" change={18} Icon={CoinFill} color="green" />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Users */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-gray-900">Recent Signups</h2>
            <Link href="#" className="text-sm text-violet-600 hover:text-violet-700 flex items-center gap-1">
              View all <ArrowRightLine className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-1">
            {recentUsers.map(({ name, role, joined, status }) => (
              <div key={name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <Avatar name={name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{name}</p>
                  <p className="text-xs text-gray-400 capitalize">{role} · {joined}</p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  status === 'active' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'
                }`}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Health */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-5">Platform Health</h2>
          <div className="space-y-4">
            {[
              { label: 'User Retention', value: 87, color: 'bg-violet-500' },
              { label: 'Campaign Success', value: 92, color: 'bg-green-500' },
              { label: 'Influencer Activity', value: 74, color: 'bg-blue-500' },
              { label: 'Brand Satisfaction', value: 96, color: 'bg-pink-500' },
            ].map(({ label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600">{label}</span>
                  <span className="font-semibold text-gray-900">{value}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-violet-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <LineChartFill className="w-5 h-5 text-violet-600" />
              <span className="text-sm font-semibold text-violet-700">All systems healthy</span>
            </div>
            <p className="text-xs text-violet-600">Platform performance is excellent this week.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
