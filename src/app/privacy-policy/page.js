import Link from 'next/link';
import { ShieldFill, ArrowLeftLine, CheckboxCircleFill } from '@phyoofficial/phyo-icon-library';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us, such as when you create an account, fill out a profile, or contact us for support. This includes your name, email address, profile information, and any content you submit. We also collect usage data automatically, including log data, device information, and cookies.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to provide, maintain, and improve our services; process transactions; send you technical notices and support messages; respond to your comments and questions; send marketing communications (with your consent); and monitor and analyze trends and usage.`,
  },
  {
    title: '3. Information Sharing',
    content: `We do not sell, trade, or otherwise transfer your personally identifiable information to third parties without your consent, except as described in this policy. We may share your information with service providers who assist us in operating our platform, conducting our business, or servicing you, as long as those parties agree to keep this information confidential.`,
  },
  {
    title: '4. Data Security',
    content: `We implement appropriate technical and organizational security measures to protect your information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: '5. Cookies',
    content: `We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some features of our service may not function properly.`,
  },
  {
    title: '6. Your Rights',
    content: `Depending on your location, you may have certain rights regarding your personal data, including the right to access, correct, or delete your personal information. To exercise these rights, please contact us at privacy@phyo.com.`,
  },
  {
    title: '7. Changes to This Policy',
    content: `We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the effective date. We encourage you to review this Privacy Policy periodically.`,
  },
  {
    title: '8. Contact Us',
    content: `If you have any questions about this Privacy Policy, please contact us at privacy@phyo.com or write to us at Phyo Inc., 123 Platform Street, San Francisco, CA 94102.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-violet-600 to-violet-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/landing" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeftLine className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <ShieldFill className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-white/70 text-sm">Effective Date: January 1, 2025 · Last updated: February 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1">
        {/* Summary */}
        <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6 mb-8">
          <h2 className="font-semibold text-violet-900 mb-3 flex items-center gap-2">
            <CheckboxCircleFill className="w-5 h-5 text-violet-600" />
            Privacy at a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: 'We don\'t sell your data', desc: 'Your personal information is never sold to third parties.' },
              { title: 'You control your data', desc: 'Request access, correction, or deletion at any time.' },
              { title: 'We use encryption', desc: 'All data is encrypted in transit and at rest.' },
            ].map(({ title, desc }) => (
              <div key={title} className="flex items-start gap-2">
                <CheckboxCircleFill className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {sections.map(({ title, content }, i) => (
            <div key={title} className={`p-6 ${i !== sections.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <h2 className="font-semibold text-gray-900 mb-3">{title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-4">Have questions about your privacy?</p>
          <a href="mailto:privacy@phyo.com" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
            Contact Privacy Team
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
