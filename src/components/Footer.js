import Link from 'next/link';
import { InstagramFill, TwitterXFill, LinkedinFill, YoutubeFill } from '@phyoofficial/phyo-icon-library';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="font-bold text-xl text-white">Phyo</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-6">
              Connect brands with the perfect influencers. Drive authentic campaigns that resonate with real audiences.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: InstagramFill, href: '#' },
                { Icon: TwitterXFill, href: '#' },
                { Icon: LinkedinFill, href: '#' },
                { Icon: YoutubeFill, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-violet-600 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/landing" className="hover:text-violet-400 transition-colors">Features</Link></li>
              <li><Link href="/influencer-search-results" className="hover:text-violet-400 transition-colors">Find Influencers</Link></li>
              <li><Link href="/home" className="hover:text-violet-400 transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-violet-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/login" className="hover:text-violet-400 transition-colors">Login</Link></li>
              <li><Link href="/signup" className="hover:text-violet-400 transition-colors">Sign Up</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Phyo. All rights reserved.</p>
          <Link href="/privacy-policy" className="hover:text-violet-400 transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
