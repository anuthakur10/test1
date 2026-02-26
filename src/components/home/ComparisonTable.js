import {
  CheckboxCircleFill,
  CloseFill,
  AwardFill,
} from '@phyoofficial/phyo-icon-library';

const competitors = ['Phyo', 'Competitor A', 'Competitor B', 'Competitor C'];

const rows = [
  { label: 'Turnaround Time',    values: ['< 5 min', '2–3 days', '1–2 days', '4+ hrs'] },
  { label: 'AI-Powered Search',  values: [true,  false, false, false] },
  { label: 'Real-time Analytics',values: [true,  false, true,  false] },
  { label: 'Global Influencers', values: ['300K+', '50K', '80K', '40K'] },
  { label: 'Countries Covered',  values: ['15+',   '5',   '8',   '3']   },
  { label: 'Languages Supported',values: ['95+',   '10',  '20',  '8']   },
  { label: 'ROI Tracking',       values: [true,  false, true,  false] },
  { label: 'Campaign Management',values: [true,  false, false, true]  },
];

export default function ComparisonTable() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Why Phyo beats the rest
          </h2>
          <p className="text-gray-500">See how we stack up against traditional influencer platforms</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-5 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-sm font-semibold">
            <div className="py-4 px-5 col-span-1">Feature</div>
            {competitors.map((c, i) => (
              <div key={c} className={`py-4 px-4 text-center ${i === 0 ? 'bg-white/20' : ''}`}>
                {i === 0 ? (
                  <span className="flex items-center justify-center gap-1">
                    <AwardFill className="w-4 h-4 text-yellow-300" /> {c}
                  </span>
                ) : c}
              </div>
            ))}
          </div>

          {rows.map(({ label, values }, ri) => (
            <div
              key={label}
              className={`grid grid-cols-5 text-sm border-b border-gray-50 last:border-0 ${
                ri % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
              }`}
            >
              <div className="py-4 px-5 font-medium text-gray-700">{label}</div>
              {values.map((v, i) => (
                <div
                  key={i}
                  className={`py-4 px-4 text-center ${i === 0 ? 'font-semibold text-violet-700' : 'text-gray-500'}`}
                >
                  {typeof v === 'boolean' ? (
                    v ? (
                      <CheckboxCircleFill className={`w-5 h-5 mx-auto ${i === 0 ? 'text-violet-500' : 'text-green-400'}`} />
                    ) : (
                      <CloseFill className="w-5 h-5 mx-auto text-red-300" />
                    )
                  ) : v}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
