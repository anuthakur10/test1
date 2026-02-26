'use client';

import Link from 'next/link';
import {
  UserFill,
  BriefcaseFill,
  BarChartFill,
  WalletFill,
  CoinFill,
  HeartFill,
  StarFill,
  InstagramFill,
  TiktokFill,
  YoutubeFill,
  ArrowRightLine,
  VerifiedBadgeFill,
  CheckboxCircleFill,
} from '@phyoofficial/phyo-icon-library';
import StatsCard from '@/components/StatsCard';
import { useAuth } from '@/context/AuthContext';

const campaigns = [
  { brand: 'StyleCo', type: 'Instagram Post', deadline: 'Mar 5', budget: '$800', status: 'Active' },
  { brand: 'TechGear', type: 'YouTube Review', deadline: 'Mar 12', budget: '$1,500', status: 'In Review' },
  { brand: 'FitLife', type: 'TikTok Series', deadline: 'Mar 20', budget: '$600', status: 'Pending' },
];

export default function InfluencerDashboard() {
  const { user } = useAuth();

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Creator Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your campaigns and track your growth</p>
        </div>
        <Link
          href="/details"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
        >
          <UserFill className="w-4 h-4" /> Edit Profile
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatsCard title="Total Followers" value="125K" change={8} Icon={UserFill} color="violet" />
        <StatsCard title="Avg. Engagement" value="4.2%" change={12} Icon={HeartFill} color="pink" />
        <StatsCard title="Active Campaigns" value="3" change={50} Icon={BriefcaseFill} color="blue" />
        <StatsCard title="Monthly Earnings" value="$3,200" change={28} Icon={WalletFill} color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaigns */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-gray-900">My Campaigns</h2>
              <span className="text-xs bg-violet-100 text-violet-600 px-2.5 py-1 rounded-full font-medium">3 active</span>
            </div>
            <div className="space-y-3">
              {campaigns.map(({ brand, type, deadline, budget, status }) => (
                <div key={brand} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-violet-50 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {brand[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{brand}</p>
                    <p className="text-xs text-gray-500">{type} · Due {deadline}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{budget}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      status === 'Active' ? 'bg-green-50 text-green-600' :
                      status === 'In Review' ? 'bg-blue-50 text-blue-600' :
                      'bg-yellow-50 text-yellow-600'
                    }`}>
                      {status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platforms */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-5">Platform Performance</h2>
            <div className="grid grid-cols-3 gap-4">
              {[
                { Icon: InstagramFill, name: 'Instagram', followers: '85K', eng: '4.8%', color: 'text-pink-500 bg-pink-50' },
                { Icon: TiktokFill, name: 'TikTok', followers: '28K', eng: '7.2%', color: 'text-gray-900 bg-gray-100' },
                { Icon: YoutubeFill, name: 'YouTube', followers: '12K', eng: '3.1%', color: 'text-red-600 bg-red-50' },
              ].map(({ Icon, name, followers, eng, color }) => (
                <div key={name} className={`p-4 rounded-xl ${color.split(' ')[1]} text-center`}>
                  <Icon className={`w-6 h-6 ${color.split(' ')[0]} mx-auto mb-2`} />
                  <p className="text-xs font-medium text-gray-600">{name}</p>
                  <p className="font-bold text-gray-900 text-sm mt-1">{followers}</p>
                  <p className="text-xs text-gray-500">{eng} eng.</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Card */}
          <div className="bg-gradient-to-br from-violet-600 to-pink-600 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white font-bold">
                {user?.name?.[0] || 'J'}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <p className="font-semibold">{user?.name || 'Jane Influencer'}</p>
                  <VerifiedBadgeFill className="w-4 h-4 text-yellow-300" />
                </div>
                <p className="text-white/70 text-sm">@{user?.name?.toLowerCase().replace(' ', '') || 'jane'}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div><p className="font-bold text-sm">125K</p><p className="text-white/60 text-xs">Followers</p></div>
              <div><p className="font-bold text-sm">4.2%</p><p className="text-white/60 text-xs">Eng. Rate</p></div>
              <div><p className="font-bold text-sm">890</p><p className="text-white/60 text-xs">Posts</p></div>
            </div>
          </div>

          {/* Earnings */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <WalletFill className="w-5 h-5 text-green-500" />
              <h2 className="font-semibold text-gray-900">Earnings</h2>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-sm text-gray-500">This Month</span><span className="font-semibold text-gray-900">$3,200</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500">Last Month</span><span className="font-semibold text-gray-900">$2,500</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500">Total Earned</span><span className="font-semibold text-violet-600">$28,400</span></div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <CheckboxCircleFill className="w-4 h-4" />
                <span>$1,200 pending payout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
