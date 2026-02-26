import Link from 'next/link';
import { ShieldFill, ArrowRightLine, CheckboxCircleFill } from '@phyoofficial/phyo-icon-library';

const trustBadges = ['No credit card required', 'Free forever plan', 'Cancel anytime'];

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <ShieldFill className="w-14 h-14 text-violet-400 mx-auto mb-6" />
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to find your perfect influencer?
        </h2>
        <p className="text-white/70 text-lg mb-8">
          Join thousands of brands using Phyo to scale faster with authentic creator partnerships.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-sm"
          >
            Start with Free Trial <ArrowRightLine className="w-4 h-4" />
          </Link>
          <Link
            href="/influencer-search-results"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 font-semibold px-8 py-4 rounded-xl transition-colors text-sm"
          >
            Watch Demo
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-white/50">
          {trustBadges.map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <CheckboxCircleFill className="w-4 h-4 text-green-400" /> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
