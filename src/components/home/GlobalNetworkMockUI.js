const countries = [
  { country: '🇺🇸 USA',     count: '85K' },
  { country: '🇮🇳 India',   count: '62K' },
  { country: '🇬🇧 UK',      count: '28K' },
  { country: '🇦🇪 UAE',     count: '18K' },
  { country: '🇧🇷 Brazil',  count: '34K' },
  { country: '🇩🇪 Germany', count: '21K' },
  { country: '🇫🇷 France',  count: '17K' },
  { country: '🇯🇵 Japan',   count: '14K' },
  { country: '🌍 +7 more',  count: '21K' },
];

export default function GlobalNetworkMockUI() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-violet-50 rounded-3xl p-6 border border-blue-100 shadow-sm">
      <p className="text-sm font-semibold text-gray-700 mb-4">Global Creator Network</p>
      <div className="grid grid-cols-3 gap-3">
        {countries.map(({ country, count }) => (
          <div key={country} className="bg-white rounded-xl p-3 text-center shadow-sm">
            <p className="text-xs font-medium text-gray-700">{country}</p>
            <p className="text-sm font-bold text-violet-600 mt-0.5">{count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
