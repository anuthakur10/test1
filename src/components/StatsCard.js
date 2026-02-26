import { ArrowUpFill, ArrowDownFill } from '@phyoofficial/phyo-icon-library';

export default function StatsCard({ title, value, change, Icon, color = 'violet' }) {
  const isPositive = change >= 0;

  const colorMap = {
    violet: 'bg-violet-100 text-violet-600',
    pink: 'bg-pink-100 text-pink-600',
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    orange: 'bg-orange-100 text-orange-600',
    red: 'bg-red-100 text-red-600',
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${colorMap[color]} rounded-xl flex items-center justify-center`}>
          {Icon && <Icon className="w-6 h-6" />}
        </div>
        {change !== undefined && (
          <span className={`flex items-center gap-1 text-sm font-semibold px-2.5 py-1 rounded-full ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
            {isPositive
              ? <ArrowUpFill className="w-3.5 h-3.5" />
              : <ArrowDownFill className="w-3.5 h-3.5" />
            }
            {Math.abs(change)}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{title}</p>
    </div>
  );
}
