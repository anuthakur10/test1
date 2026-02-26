'use client';

import { useAuth } from '@/context/AuthContext';
import Sidebar from '@/components/Sidebar';

export default function InfluencerLayout({ children }) {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="influencer" user={user} />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
