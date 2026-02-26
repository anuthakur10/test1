import { NextResponse } from 'next/server';
import { INFLUENCERS } from '../route';

const DETAIL_DATA = {
  '1': { following: 1200, posts: 890, avgLikes: 5000, avgComments: 230 },
  '2': { following: 450, posts: 320, avgLikes: 3800, avgComments: 410 },
  '3': { following: 890, posts: 540, avgLikes: 8500, avgComments: 320 },
  '4': { following: 2100, posts: 210, avgLikes: 3200, avgComments: 180 },
  '5': { following: 670, posts: 1100, avgLikes: 7800, avgComments: 560 },
  '6': { following: 980, posts: 430, avgLikes: 4600, avgComments: 290 },
};

export async function GET(request, { params }) {
  const influencer = INFLUENCERS.find((i) => i.id === params.id);

  if (!influencer) {
    return NextResponse.json({ error: 'Influencer not found' }, { status: 404 });
  }

  return NextResponse.json({
    influencer: { ...influencer, ...(DETAIL_DATA[params.id] || {}) },
  });
}
