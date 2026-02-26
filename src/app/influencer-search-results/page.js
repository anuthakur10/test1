'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  FilterFill,
  SearchLine,
  CloseLine,
  UserFill,
  GridFill,
  MenuFill,
} from '@phyoofficial/phyo-icon-library';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InfluencerCard from '@/components/InfluencerCard';
import SearchBar from '@/components/SearchBar';
import { CardSkeleton, PageLoading } from '@/components/Loading';
import { useAuth } from '@/context/AuthContext';

const CATEGORIES = ['Fashion', 'Lifestyle', 'Technology', 'Gaming', 'Fitness', 'Health', 'Food', 'Travel', 'Beauty', 'Skincare', 'Streetwear'];
const PLATFORMS = ['Instagram', 'TikTok', 'YouTube', 'Twitter'];

function SearchResultsContent() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [influencers, setInfluencers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '', platform: '' });
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [showFilters, setShowFilters] = useState(false);
  const [gridView, setGridView] = useState(true);

  const fetchInfluencers = async (q = query, f = filters) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (f.category) params.set('category', f.category);
      if (f.platform) params.set('platform', f.platform);
      const res = await fetch(`/api/influencers?${params}`);
      const data = await res.json();
      setInfluencers(data.influencers || []);
    } catch {
      setInfluencers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInfluencers();
  }, [filters]);

  const handleSearch = (q) => {
    setQuery(q);
    fetchInfluencers(q, filters);
  };

  const clearFilter = (key) => {
    const newFilters = { ...filters, [key]: '' };
    setFilters(newFilters);
  };

  const activeFilters = Object.entries(filters).filter(([, v]) => v);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar user={user} />

      {/* Search Header */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Find Influencers</h1>
          <SearchBar onSearch={handleSearch} placeholder="Search by name, niche, or keyword..." defaultValue={query} className="max-w-2xl" />
          {activeFilters.length > 0 && (
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <span className="text-xs text-gray-400">Active filters:</span>
              {activeFilters.map(([key, val]) => (
                <button key={key} onClick={() => clearFilter(key)} className="flex items-center gap-1.5 text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full hover:bg-violet-200 transition-colors">
                  {val} <CloseLine className="w-3 h-3" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 flex gap-8">
        {/* Filter Sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden lg:block'} w-56 flex-shrink-0`}>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FilterFill className="w-4 h-4 text-violet-500" /> Filters
            </h2>

            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Category</p>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilters((f) => ({ ...f, category: f.category === cat ? '' : cat }))}
                    className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                      filters.category === cat ? 'bg-violet-100 text-violet-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Platform</p>
              <div className="space-y-1">
                {PLATFORMS.map((p) => (
                  <button
                    key={p}
                    onClick={() => setFilters((f) => ({ ...f, platform: f.platform === p ? '' : p }))}
                    className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                      filters.platform === p ? 'bg-violet-100 text-violet-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <UserFill className="w-4 h-4 text-violet-500" />
              <span className="text-sm text-gray-600 font-medium">
                {loading ? 'Searching...' : `${influencers.length} influencers found`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 text-sm border border-gray-200 px-3 py-2 rounded-xl hover:border-violet-300 hover:text-violet-600 transition-colors"
              >
                <FilterFill className="w-4 h-4" /> Filters
              </button>
              <button onClick={() => setGridView(true)} className={`p-2 rounded-lg transition-colors ${gridView ? 'bg-violet-100 text-violet-600' : 'text-gray-400 hover:bg-gray-100'}`}>
                <GridFill className="w-4 h-4" />
              </button>
              <button onClick={() => setGridView(false)} className={`p-2 rounded-lg transition-colors ${!gridView ? 'bg-violet-100 text-violet-600' : 'text-gray-400 hover:bg-gray-100'}`}>
                <MenuFill className="w-4 h-4" />
              </button>
            </div>
          </div>

          {loading ? (
            <div className={`grid gap-5 ${gridView ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {[1, 2, 3, 4, 5, 6].map((i) => <CardSkeleton key={i} />)}
            </div>
          ) : influencers.length === 0 ? (
            <div className="text-center py-16">
              <SearchLine className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-500 text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className={`grid gap-5 ${gridView ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {influencers.map((inf) => (
                <InfluencerCard key={inf.id} influencer={inf} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function InfluencerSearchResults() {
  return (
    <Suspense fallback={<PageLoading />}>
      <SearchResultsContent />
    </Suspense>
  );
}
