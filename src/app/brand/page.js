'use client';

import Link from 'next/link';
import {
  SearchFill,
  BriefcaseFill,
  UserFill,
  BarChartFill,
  CoinFill,
  ArrowRightLine,
  AddCircleFill,
  StarFill,
  VerifiedBadgeFill,
  InstagramFill,
  TiktokFill,
} from '@phyoofficial/phyo-icon-library';
import StatsCard from '@/components/StatsCard';
import Avatar from '@/components/Avatar';

const recentInfluencers = [
  { name: 'Sarah Johnson', username: 'sarahjohnson', followers: '125K', engagement: '4.2%', status: 'Active', platforms: ['Instagram', 'TikTok'] },
  { name: 'Mike Chen', username: 'mikechen', followers: '89K', engagement: '5.8%', status: 'Pending', platforms: ['YouTube'] },
  { name: 'Emma Williams', username: 'emmaw', followers: '230K', engagement: '3.9%', status: 'Active', platforms: ['Instagram'] },
];

export default function BrandDashboard() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Brand Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your campaigns and discover creators</p>
        </div>
        <Link
          href="/influencer-search-results"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
        >
          <SearchFill className="w-4 h-4" /> Find Influencers
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatsCard title="Active Campaigns" value="4" change={25} Icon={BriefcaseFill} color="violet" />
        <StatsCard title="Influencers Hired" value="18" change={50} Icon={UserFill} color="pink" />
        <StatsCard title="Total Reach" value="2.4M" change={34} Icon={BarChartFill} color="blue" />
        <StatsCard title="Total Spent" value="$12,400" change={-5} Icon={CoinFill} color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Campaigns */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-gray-900">Active Campaigns</h2>
            <button className="flex items-center gap-1.5 text-sm text-violet-600 hover:text-violet-700 font-medium">
              <AddCircleFill className="w-4 h-4" /> New Campaign
            </button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Summer Collection 2025', influencers: 6, reach: '850K', budget: '$4,200', progress: 65, status: 'Active' },
              { name: 'Tech Product Launch', influencers: 3, reach: '420K', budget: '$2,800', progress: 30, status: 'Active' },
              { name: 'Brand Awareness Q1', influencers: 9, reach: '1.1M', budget: '$5,400', progress: 90, status: 'Ending Soon' },
            ].map(({ name, influencers, reach, budget, progress, status }) => (
              <div key={name} className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-gray-900 text-sm">{name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{influencers} influencers · {reach} reach</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status === 'Ending Soon' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>
                      {status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{budget}</p>
                  </div>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-violet-500 rounded-full" style={{ width: `${progress}%` }} />
                </div>
                <p className="text-xs text-gray-400 mt-1">{progress}% complete</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Influencers */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-gray-900">Working With</h2>
            <Link href="/influencer-search-results" className="text-sm text-violet-600 hover:text-violet-700 flex items-center gap-1">
              Find more <ArrowRightLine className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentInfluencers.map(({ name, username, followers, engagement, status, platforms }) => (
              <Link key={username} href={`/influencer-details/1`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                <Avatar name={name} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-medium text-gray-900 truncate group-hover:text-violet-600">{name}</p>
                    <VerifiedBadgeFill className="w-3.5 h-3.5 text-violet-500 flex-shrink-0" />
                  </div>
                  <p className="text-xs text-gray-400">{followers} · {engagement}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
                  {status}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-4 p-4 bg-gradient-to-br from-violet-50 to-pink-50 rounded-xl border border-violet-100">
            <div className="flex items-center gap-2 mb-2">
              <StarFill className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-semibold text-gray-900">Recommended</span>
            </div>
            <p className="text-xs text-gray-500 mb-3">3 new influencers match your brand profile</p>
            <Link href="/influencer-search-results" className="text-xs text-violet-600 font-medium flex items-center gap-1">
              View matches <ArrowRightLine className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
