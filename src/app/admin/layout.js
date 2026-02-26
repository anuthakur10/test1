'use client';

import { useAuth } from '@/context/AuthContext';
import Sidebar from '@/components/Sidebar';

export default function AdminLayout({ children }) {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" user={user} />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
