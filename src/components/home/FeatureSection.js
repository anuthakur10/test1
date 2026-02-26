import Link from 'next/link';
import { CheckboxCircleFill, ArrowRightLine } from '@phyoofficial/phyo-icon-library';

/**
 * Reusable feature section for the landing page.
 *
 * Props:
 *   badge        – { Icon, text, bgColor, textColor }  e.g. { Icon: SearchFill, text: 'Search Instantly', bgColor: 'bg-violet-50', textColor: 'text-violet-700' }
 *   title        – string or JSX, the main heading
 *   highlight    – word(s) to colour in violet inside the title (simple string replace)
 *   description  – paragraph text
 *   checkpoints  – string[]
 *   checkColor   – Tailwind colour class for check icons, e.g. 'text-violet-500'
 *   cta          – { text, href } | null
 *   mockUI       – JSX node rendered as the visual card
 *   reversed     – boolean, if true the mockUI appears on the left
 *   bg           – Tailwind bg class, default 'bg-white'
 */
export default function FeatureSection({
  badge,
  title,
  highlight,
  description,
  checkpoints = [],
  checkColor = 'text-violet-500',
  cta = null,
  mockUI,
  reversed = false,
  bg = 'bg-white',
}) {
  const titleNode =
    highlight && typeof title === 'string' ? (
      <>
        {title.split(highlight)[0]}
        <span className="text-violet-600">{highlight}</span>
        {title.split(highlight)[1]}
      </>
    ) : (
      title
    );

  const textCol = (
    <div className={reversed ? 'order-1 lg:order-2' : undefined}>
      {badge && (
        <div
          className={`inline-flex items-center gap-2 ${badge.bgColor} ${badge.textColor} text-xs font-semibold px-3 py-1.5 rounded-full mb-5`}
        >
          {badge.Icon && <badge.Icon className="w-3.5 h-3.5" />}
          {badge.text}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
        {titleNode}
      </h2>
      <p className="text-gray-500 text-lg mb-8 leading-relaxed">{description}</p>
      {checkpoints.map((item) => (
        <div key={item} className="flex items-center gap-3 mb-3">
          <CheckboxCircleFill className={`w-5 h-5 ${checkColor} flex-shrink-0`} />
          <span className="text-gray-700 text-sm">{item}</span>
        </div>
      ))}
      {cta && (
        <Link
          href={cta.href}
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm mt-6"
        >
          {cta.text} <ArrowRightLine className="w-4 h-4" />
        </Link>
      )}
    </div>
  );

  const visualCol = (
    <div className={reversed ? 'order-2 lg:order-1' : undefined}>{mockUI}</div>
  );

  return (
    <section className={`py-20 ${bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {reversed ? (
            <>
              {visualCol}
              {textCol}
            </>
          ) : (
            <>
              {textCol}
              {visualCol}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
