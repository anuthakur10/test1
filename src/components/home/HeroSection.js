import Link from 'next/link';
import {
  SearchFill,
  RocketFill,
  ArrowRightLine,
  InstagramFill,
  TiktokFill,
  YoutubeFill,
  TwitterXFill,
} from '@phyoofficial/phyo-icon-library';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6 text-violet-200">
          <RocketFill className="w-4 h-4 text-yellow-400" />
          World&apos;s First AI Powered Influencer Search Engine
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
          Search Influencers in{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
            Seconds
          </span>{' '}
          with Phyo
        </h1>
        <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10">
          Reach the right audience faster. Phyo simplifies influencer discovery, analysis and campaign launches so you spend less time planning and more time scaling.
        </p>

        {/* Search bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="flex gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-2">
            <div className="relative flex-1">
              <SearchFill className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder='Try "fitness influencers in USA" or "beauty creators"'
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                readOnly
              />
            </div>
            <Link
              href="/influencer-search-results"
              className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm whitespace-nowrap"
            >
              <SearchFill className="w-4 h-4" /> Search
            </Link>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-white text-violet-700 hover:bg-gray-100 font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm"
          >
            Start Free Trial <ArrowRightLine className="w-4 h-4" />
          </Link>
          <Link
            href="/influencer-search-results"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm"
          >
            Watch Demo
          </Link>
        </div>

        {/* Platform row */}
        <div className="flex items-center justify-center gap-6 mt-14 text-white/40 text-xs">
          <span>Find creators on:</span>
          <InstagramFill className="w-5 h-5 text-white/60" />
          <TiktokFill className="w-5 h-5 text-white/60" />
          <YoutubeFill className="w-5 h-5 text-white/60" />
          <TwitterXFill className="w-5 h-5 text-white/60" />
        </div>
      </div>
    </section>
  );
}
