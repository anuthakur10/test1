import Link from 'next/link';
import { CheckboxCircleFill } from '@phyoofficial/phyo-icon-library';

const plans = [
  {
    name: 'Bronze',
    price: '$0',
    period: 'Free Forever',
    color: 'border-amber-300',
    badge: '',
    features: ['10 Credits / month', '5 Influencer Searches', 'Basic Analytics', 'Email Support'],
    cta: 'Get Started Free',
    ctaStyle: 'bg-amber-400 hover:bg-amber-500 text-white',
  },
  {
    name: 'Silver',
    price: '$194',
    period: '/month',
    color: 'border-gray-400',
    badge: '',
    features: ['50 Credits / month', '10 Advanced Searches', 'Campaign Tracking', 'Priority Support'],
    cta: 'Start Silver',
    ctaStyle: 'bg-gray-700 hover:bg-gray-800 text-white',
  },
  {
    name: 'Gold',
    price: '$806',
    period: '/month',
    color: 'border-violet-600',
    badge: 'Most Popular',
    features: ['250 Credits / month', '20 Deep Searches', 'Advanced ROI Tracking', 'Dedicated Manager'],
    cta: 'Start Gold',
    ctaStyle: 'bg-violet-600 hover:bg-violet-700 text-white',
  },
  {
    name: 'Premium',
    price: '$2030',
    period: '/month',
    color: 'border-pink-500',
    badge: '',
    features: ['Unlimited Credits', '100 Smart Searches', 'Full Managed Campaigns', '24/7 White-Glove Support'],
    cta: 'Start Premium',
    ctaStyle: 'bg-pink-500 hover:bg-pink-600 text-white',
  },
];

function PricingCard({ name, price, period, color, badge, features, cta, ctaStyle }) {
  return (
    <div
      className={`relative bg-white rounded-3xl border-2 ${color} shadow-sm p-7 flex flex-col hover:shadow-md transition-shadow`}
    >
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
          {badge}
        </div>
      )}
      <div className="mb-6">
        <p className="font-bold text-gray-900 text-lg mb-1">{name}</p>
        <div className="flex items-end gap-1">
          <span className="text-3xl font-extrabold text-gray-900">{price}</span>
          <span className="text-gray-400 text-sm mb-1">{period}</span>
        </div>
      </div>

      <ul className="space-y-2.5 flex-1 mb-7">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
            <CheckboxCircleFill className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href="/signup"
        className={`w-full text-center font-semibold py-3 rounded-xl text-sm transition-colors ${ctaStyle}`}
      >
        {cta}
      </Link>
    </div>
  );
}

export default function PricingSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-500 text-lg">Start free. Scale when you&apos;re ready.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          Need a custom plan?{' '}
          <Link href="/signup" className="text-violet-600 hover:underline font-medium">
            Contact us for Enterprise pricing
          </Link>
        </p>
      </div>
    </section>
  );
}
