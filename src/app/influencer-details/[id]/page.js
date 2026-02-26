'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeftLine,
  InstagramFill,
  TiktokFill,
  YoutubeFill,
  TwitterXFill,
  UserFill,
  HeartFill,
  VerifiedBadgeFill,
  MapPinFill,
  CoinFill,
  BarChartFill,
  BriefcaseFill,
  CheckboxCircleFill,
  StarFill,
  MailFill,
  ShareFill,
} from '@phyoofficial/phyo-icon-library';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PageLoading } from '@/components/Loading';
import { useAuth } from '@/context/AuthContext';

function formatNumber(num) {
  if (!num) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

const PlatformIcon = ({ platform, className }) => {
  const map = {
    Instagram: <InstagramFill className={`${className} text-pink-500`} />,
    TikTok: <TiktokFill className={`${className} text-gray-800`} />,
    YouTube: <YoutubeFill className={`${className} text-red-600`} />,
    Twitter: <TwitterXFill className={`${className} text-gray-800`} />,
  };
  return map[platform] || null;
};

export default function InfluencerDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [influencer, setInfluencer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/influencers/${id}`)
      .then((r) => r.json())
      .then((d) => setInfluencer(d.influencer))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PageLoading />;

  if (!influencer) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar user={user} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <UserFill className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">Influencer not found</h2>
            <Link href="/influencer-search-results" className="text-violet-600 hover:underline text-sm">
              Back to search
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar user={user} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {/* Back */}
        <Link href="/influencer-search-results" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-violet-600 transition-colors mb-6">
          <ArrowLeftLine className="w-4 h-4" /> Back to results
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Cover */}
              <div className="h-24 bg-gradient-to-br from-violet-500 to-pink-500" />
              <div className="px-6 pb-6">
                <div className="-mt-10 mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold ring-4 ring-white">
                    {influencer.name?.[0]}
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold text-gray-900">{influencer.name}</h1>
                  {influencer.verified && <VerifiedBadgeFill className="w-5 h-5 text-violet-600" />}
                </div>
                <p className="text-gray-500 text-sm mb-3">@{influencer.username}</p>

                {influencer.location && (
                  <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
                    <MapPinFill className="w-4 h-4 text-violet-400" />
                    {influencer.location}
                  </div>
                )}

                {influencer.rate && (
                  <div className="flex items-center gap-1.5 text-sm text-gray-700 font-medium mb-4">
                    <CoinFill className="w-4 h-4 text-yellow-500" />
                    {influencer.rate} / post
                  </div>
                )}

                {influencer.categories && (
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {influencer.categories.map((c) => (
                      <span key={c} className="text-xs bg-violet-50 text-violet-600 px-3 py-1 rounded-full font-medium">
                        {c}
                      </span>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  <button className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm">
                    <MailFill className="w-4 h-4" /> Contact Influencer
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl transition-colors text-sm">
                    <ShareFill className="w-4 h-4" /> Share Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Platforms */}
            {influencer.platforms && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mt-4">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">Platforms</h3>
                <div className="space-y-2">
                  {influencer.platforms.map((p) => (
                    <div key={p} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50">
                      <PlatformIcon platform={p} className="w-5 h-5" />
                      <span className="text-sm text-gray-700">{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-5">
            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { Icon: UserFill, label: 'Followers', value: formatNumber(influencer.followers), color: 'text-violet-600 bg-violet-50' },
                { Icon: HeartFill, label: 'Engagement', value: `${influencer.engagement}%`, color: 'text-pink-500 bg-pink-50' },
                { Icon: BarChartFill, label: 'Avg. Likes', value: formatNumber(influencer.avgLikes), color: 'text-blue-500 bg-blue-50' },
                { Icon: BriefcaseFill, label: 'Posts', value: influencer.posts || '—', color: 'text-green-500 bg-green-50' },
              ].map(({ Icon, label, value, color }) => (
                <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
                  <div className={`w-10 h-10 ${color.split(' ')[1]} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                    <Icon className={`w-5 h-5 ${color.split(' ')[0]}`} />
                  </div>
                  <p className="font-bold text-gray-900 text-lg">{value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* About */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-semibold text-gray-900 mb-3">About</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{influencer.bio}</p>
            </div>

            {/* Why Work With */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Why work with {influencer.name?.split(' ')[0]}?</h2>
              <div className="space-y-3">
                {[
                  'Verified authentic followers — no bots',
                  `${influencer.engagement}% engagement rate (above industry average)`,
                  'Consistent posting schedule and high-quality content',
                  'Experience with brand collaborations and sponsored content',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <CheckboxCircleFill className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <StarFill className="w-5 h-5 text-yellow-400" />
                <h2 className="font-semibold text-gray-900">Brand Reviews</h2>
              </div>
              {[
                { brand: 'StyleCo', rating: 5, comment: 'Amazing content quality and very professional. Highly recommend!', date: 'Jan 2025' },
                { brand: 'TechGear', rating: 4, comment: 'Great engagement and authentic promotion. Would work with again.', date: 'Dec 2024' },
              ].map(({ brand, rating, comment, date }) => (
                <div key={brand} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm text-gray-900">{brand}</span>
                    <span className="text-xs text-gray-400">{date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-1.5">
                    {[1,2,3,4,5].map(i => <StarFill key={i} className={`w-3.5 h-3.5 ${i <= rating ? 'text-yellow-400' : 'text-gray-200'}`} />)}
                  </div>
                  <p className="text-sm text-gray-600">{comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
