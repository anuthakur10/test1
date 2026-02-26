import Link from 'next/link';
import { InstagramFill, TiktokFill, YoutubeFill, TwitterXFill, VerifiedBadgeFill, UserFill, HeartFill } from '@phyoofficial/phyo-icon-library';
import Avatar from './Avatar';

function formatNumber(num) {
  if (!num) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

const PlatformIcon = ({ platform }) => {
  const map = {
    Instagram: <InstagramFill className="w-3.5 h-3.5 text-pink-500" />,
    TikTok: <TiktokFill className="w-3.5 h-3.5 text-gray-800" />,
    YouTube: <YoutubeFill className="w-3.5 h-3.5 text-red-600" />,
    Twitter: <TwitterXFill className="w-3.5 h-3.5 text-gray-800" />,
  };
  return map[platform] || null;
};

export default function InfluencerCard({ influencer }) {
  const { id, name, username, avatar, bio, followers, engagement, categories, platforms, verified } = influencer;

  return (
    <Link href={`/influencer-details/${id}`} className="block group">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-violet-200 transition-all duration-200 h-full">
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <Avatar src={avatar} name={name} size="lg" />
            {verified && (
              <VerifiedBadgeFill className="absolute -bottom-1 -right-1 w-5 h-5 text-violet-600 bg-white rounded-full" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate group-hover:text-violet-600 transition-colors">
              {name}
            </h3>
            <p className="text-sm text-gray-500">@{username}</p>
            {platforms && (
              <div className="flex gap-2 mt-1.5">
                {platforms.map((p) => (
                  <span key={p} className="flex items-center gap-1 text-xs bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">
                    <PlatformIcon platform={p} />
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {bio && <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">{bio}</p>}

        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center gap-1.5">
            <UserFill className="w-4 h-4 text-violet-400" />
            <div>
              <p className="font-bold text-gray-900 text-sm">{formatNumber(followers)}</p>
              <p className="text-gray-400 text-xs">Followers</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <HeartFill className="w-4 h-4 text-pink-400" />
            <div>
              <p className="font-bold text-gray-900 text-sm">{engagement}%</p>
              <p className="text-gray-400 text-xs">Engagement</p>
            </div>
          </div>
          {categories && (
            <div className="flex gap-1 flex-wrap justify-end">
              {categories.slice(0, 2).map((c) => (
                <span key={c} className="text-xs bg-violet-50 text-violet-600 px-2 py-1 rounded-full font-medium">
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
