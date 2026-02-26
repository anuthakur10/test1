const metrics = [
  { label: 'Total Reach',  value: '2.4M'  },
  { label: 'Conversions', value: '18.4K'  },
  { label: 'ROI',          value: '340%'  },
];

const bars = [40, 65, 50, 80, 55, 90, 70, 95, 60, 85, 75, 100];

export default function DashboardMockUI() {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <p className="font-semibold text-gray-900 text-sm">Campaign Performance</p>
        <span className="text-xs bg-green-50 text-green-600 font-semibold px-2.5 py-1 rounded-full">Live</span>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {metrics.map(({ label, value }) => (
          <div key={label} className="bg-violet-50 rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="text-xs text-green-500 mt-0.5">↑ vs last week</p>
          </div>
        ))}
      </div>
      {/* Fake bar chart */}
      <div className="flex items-end gap-1 h-20 px-2">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-600 to-pink-400 opacity-80"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <p className="text-xs text-gray-400 text-center mt-2">Last 12 weeks performance</p>
    </div>
  );
}
