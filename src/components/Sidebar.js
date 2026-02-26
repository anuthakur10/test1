'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Dashboard2Fill,
  SearchFill,
  BarChartFill,
  BriefcaseFill,
  SettingsFill,
  UserFill,
  GroupFill,
  HomeFill,
  WalletFill,
  LogoutBoxRFill,
  CoinFill,
} from '@phyoofficial/phyo-icon-library';
import Avatar from './Avatar';

const navItems = {
  admin: [
    { href: '/admin', label: 'Dashboard', Icon: Dashboard2Fill },
    { href: '/influencer-search-results', label: 'Influencers', Icon: UserFill },
    { href: '/admin/brands', label: 'Brands', Icon: BriefcaseFill },
    { href: '/admin/users', label: 'All Users', Icon: GroupFill },
    { href: '/admin/analytics', label: 'Analytics', Icon: BarChartFill },
    { href: '/details', label: 'Settings', Icon: SettingsFill },
  ],
  brand: [
    { href: '/brand', label: 'Dashboard', Icon: Dashboard2Fill },
    { href: '/influencer-search-results', label: 'Find Influencers', Icon: SearchFill },
    { href: '/brand/campaigns', label: 'Campaigns', Icon: BriefcaseFill },
    { href: '/brand/analytics', label: 'Analytics', Icon: BarChartFill },
    { href: '/details', label: 'Profile', Icon: SettingsFill },
  ],
  influencer: [
    { href: '/influencer', label: 'Dashboard', Icon: Dashboard2Fill },
    { href: '/influencer/campaigns', label: 'Campaigns', Icon: BriefcaseFill },
    { href: '/influencer/earnings', label: 'Earnings', Icon: WalletFill },
    { href: '/influencer/analytics', label: 'Analytics', Icon: BarChartFill },
    { href: '/details', label: 'My Profile', Icon: UserFill },
  ],
};

export default function Sidebar({ role = 'brand', user = null }) {
  const pathname = usePathname();
  const items = navItems[role] || navItems.brand;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="font-bold text-lg text-gray-900">Phyo</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {items.map(({ href, label, Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${
                isActive
                  ? 'bg-violet-50 text-violet-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-violet-600' : 'text-gray-400'}`} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      {user && (
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <Avatar src={user.avatar} name={user.name} size="sm" online />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{role}</p>
            </div>
          </div>
          <Link
            href="/logout"
            className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 transition-colors"
          >
            <LogoutBoxRFill className="w-4 h-4" /> Logout
          </Link>
        </div>
      )}
    </aside>
  );
}
