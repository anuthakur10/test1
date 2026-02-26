import { SearchFill } from '@phyoofficial/phyo-icon-library';

const results = [
  { name: 'Emma Williams', cat: 'Fitness · USA',   followers: '230K', eng: '3.9%' },
  { name: 'Carlos Rivera', cat: 'Health · Miami',  followers: '56K',  eng: '6.1%' },
  { name: 'Aisha Patel',   cat: 'Wellness · NYC',  followers: '178K', eng: '4.7%' },
];

export default function SearchMockUI() {
  return (
    <div className="bg-gradient-to-br from-violet-50 to-pink-50 rounded-3xl p-6 border border-violet-100 shadow-sm">
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 mb-4">
          <SearchFill className="w-4 h-4 text-violet-400" />
          <span className="text-gray-400 text-sm">fitness influencers in USA…</span>
        </div>
        {results.map(({ name, cat, followers, eng }) => (
          <div key={name} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-pink-400 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900">{name}</p>
              <p className="text-xs text-gray-400">{cat}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-gray-900">{followers}</p>
              <p className="text-xs text-green-500">{eng}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-violet-400 font-medium">Showing 3 of 1,240 results · 0.3s</p>
    </div>
  );
}
