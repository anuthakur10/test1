import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/home/HeroSection';
import StatsBar from '@/components/home/StatsBar';
import FeatureSection from '@/components/home/FeatureSection';
import ComparisonTable from '@/components/home/ComparisonTable';
import PricingSection from '@/components/home/PricingSection';
import CTASection from '@/components/home/CTASection';
import SearchMockUI from '@/components/home/SearchMockUI';
import DashboardMockUI from '@/components/home/DashboardMockUI';
import GlobalNetworkMockUI from '@/components/home/GlobalNetworkMockUI';
import {
  SearchFill,
  BarChartFill,
  GlobeFill,
} from '@phyoofficial/phyo-icon-library';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <HeroSection />

      <StatsBar />

      <FeatureSection
        badge={{ Icon: SearchFill, text: 'Search Instantly', bgColor: 'bg-violet-50', textColor: 'text-violet-700' }}
        title="Find Creators in Seconds"
        highlight="Seconds"
        description="No more scrolling for hours. Just type your niche, and our AI shows you the best-fit influencers instantly — filtered by audience, location, platform and engagement."
        checkpoints={[
          'AI-powered semantic search',
          'Filter by niche, location & platform',
          'Real follower & engagement data',
          'Instant influencer shortlists',
        ]}
        checkColor="text-violet-500"
        cta={{ text: 'Try Search Now', href: '/influencer-search-results' }}
        mockUI={<SearchMockUI />}
        bg="bg-white"
      />

      <FeatureSection
        badge={{ Icon: BarChartFill, text: 'Real Results', bgColor: 'bg-green-50', textColor: 'text-green-700' }}
        title="Track Your Campaigns Live"
        highlight="Live"
        description="See clear performance reports and accurate ROI tracking from start to finish. Know exactly what's working and optimize in real-time."
        checkpoints={[
          'Live campaign dashboards',
          'Accurate ROI measurement',
          'Influencer performance scores',
          'Automated progress reports',
        ]}
        checkColor="text-green-500"
        mockUI={<DashboardMockUI />}
        reversed
        bg="bg-gray-50"
      />

      <FeatureSection
        badge={{ Icon: GlobeFill, text: 'Zero Hassle', bgColor: 'bg-blue-50', textColor: 'text-blue-700' }}
        title="Fully Managed Campaigns"
        highlight="Campaigns"
        description="From Delhi to Dubai, LA to London — get access to 300K+ real influencers across 15+ countries and 95+ languages. We handle everything, you get results."
        checkpoints={[
          '300K+ verified real influencers',
          '15+ countries globally',
          '95+ languages supported',
          'End-to-end campaign management',
        ]}
        checkColor="text-blue-500"
        cta={{ text: 'Get Started', href: '/signup' }}
        mockUI={<GlobalNetworkMockUI />}
        bg="bg-white"
      />

      <ComparisonTable />

      <PricingSection />

      <CTASection />

      <Footer />
    </div>
  );
}
