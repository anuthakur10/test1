import {
  UserFill,
  GlobeFill,
  StarFill,
  LineChartFill,
} from '@phyoofficial/phyo-icon-library';

const stats = [
  { value: '300K+', label: 'Authentic Influencers', Icon: UserFill,       color: 'text-violet-600' },
  { value: '15+',   label: 'Countries Covered',    Icon: GlobeFill,       color: 'text-blue-500'   },
  { value: '95+',   label: 'Languages Supported',  Icon: StarFill,        color: 'text-yellow-500' },
  { value: '97.8%', label: 'Avg. TAT Reduction',   Icon: LineChartFill,   color: 'text-green-500'  },
];

export default function StatsBar() {
  return (
    <section className="py-14 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, label, Icon, color }) => (
            <div key={label}>
              <Icon className={`w-8 h-8 ${color} mx-auto mb-3`} />
              <p className="text-3xl font-extrabold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
