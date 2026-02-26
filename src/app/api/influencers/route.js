import { NextResponse } from 'next/server';

export const INFLUENCERS = [
  {
    id: '1',
    name: 'Sarah Johnson',
    username: 'sarahjohnson',
    bio: 'Lifestyle & Fashion blogger based in NYC. Passionate about sustainable fashion and authentic storytelling.',
    followers: 125000,
    engagement: 4.2,
    categories: ['Fashion', 'Lifestyle'],
    platforms: ['Instagram', 'TikTok'],
    avatar: null,
    location: 'New York, USA',
    rate: '$500–$2,000',
    verified: true,
  },
  {
    id: '2',
    name: 'Mike Chen',
    username: 'mikechen',
    bio: 'Tech reviewer and gadget enthusiast. Honest reviews, real opinions.',
    followers: 89000,
    engagement: 5.8,
    categories: ['Technology', 'Gaming'],
    platforms: ['YouTube', 'Twitter'],
    avatar: null,
    location: 'San Francisco, USA',
    rate: '$300–$1,500',
    verified: true,
  },
  {
    id: '3',
    name: 'Emma Williams',
    username: 'emmaw',
    bio: 'Fitness coach & wellness advocate helping people live healthier lives.',
    followers: 230000,
    engagement: 3.9,
    categories: ['Fitness', 'Health'],
    platforms: ['Instagram', 'YouTube'],
    avatar: null,
    location: 'London, UK',
    rate: '$800–$3,000',
    verified: true,
  },
  {
    id: '4',
    name: 'Carlos Rivera',
    username: 'carlosrivera',
    bio: 'Food & travel content creator exploring the world one bite at a time.',
    followers: 56000,
    engagement: 6.1,
    categories: ['Food', 'Travel'],
    platforms: ['Instagram', 'TikTok'],
    avatar: null,
    location: 'Miami, USA',
    rate: '$200–$800',
    verified: false,
  },
  {
    id: '5',
    name: 'Aisha Patel',
    username: 'aishapatel',
    bio: 'Beauty & skincare enthusiast. Honest reviews for all skin types.',
    followers: 178000,
    engagement: 4.7,
    categories: ['Beauty', 'Skincare'],
    platforms: ['Instagram', 'YouTube'],
    avatar: null,
    location: 'Mumbai, India',
    rate: '$600–$2,500',
    verified: true,
  },
  {
    id: '6',
    name: 'James Kim',
    username: 'jameskim',
    bio: 'Streetwear & sneaker culture. Curator of the freshest fits.',
    followers: 95000,
    engagement: 5.2,
    categories: ['Fashion', 'Streetwear'],
    platforms: ['Instagram', 'TikTok'],
    avatar: null,
    location: 'Seoul, South Korea',
    rate: '$400–$1,800',
    verified: true,
  },
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.toLowerCase();
  const category = searchParams.get('category');
  const platform = searchParams.get('platform');

  let results = [...INFLUENCERS];

  if (q) {
    results = results.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.username.toLowerCase().includes(q) ||
        i.bio.toLowerCase().includes(q)
    );
  }
  if (category) results = results.filter((i) => i.categories.includes(category));
  if (platform) results = results.filter((i) => i.platforms.includes(platform));

  return NextResponse.json({ influencers: results, total: results.length });
}
