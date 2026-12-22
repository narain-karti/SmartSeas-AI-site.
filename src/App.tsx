import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { useRoute } from './lib/router';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { WhySmartSeasPage } from './pages/WhySmartSeasPage';
import { IntegrationsPage } from './pages/IntegrationsPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { ContactPage } from './pages/ContactPage';
import { RequestDemoPage } from './pages/RequestDemoPage';
import { PricingPage } from './pages/PricingPage';
import { BlogPage } from './pages/BlogPage';
import { WebinarPage } from './pages/WebinarPage';
import { SupportPage } from './pages/SupportPage';
import {
  PrivacyPolicyPage,
  PoshPolicyPage,
  TermsPage,
  TrustCenterPage,
} from './pages/LegalPages';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'SmartSeas AI — The Intelligence Behind Every Smarter Voyage',
  '/about': 'About SmartSeas AI — Turning Maritime Knowledge Into Actionable Intelligence',
  '/features': 'Platform & Features — SmartSeas AI',
  '/smartseas-ai-why-us': 'Why SmartSeas AI — Built Around the Vessel',
  '/why-smartseas': 'Why SmartSeas AI — Built Around the Vessel',
  '/solutions': 'Solutions by Maritime Role — SmartSeas AI',
  '/integrations': 'Integrations Ecosystem — SmartSeas AI',
  '/case-studies': 'Case Studies — SmartSeas AI',
  '/case-studies-hand-steering-seizure-avoidance': 'Hand Steering Seizure Avoidance — SmartSeas AI',
  '/case-studies-resolving-engine-rpm-fluctuations': 'Resolving Engine RPM Fluctuations — SmartSeas AI',
  '/blog': 'Blog & Maritime Insights — SmartSeas AI',
  '/webinars/cutting-vessel-downtime-with-ai': 'Cutting Vessel Downtime with AI — Webinar | SmartSeas AI',
  '/pricing': 'Pricing Plans — SmartSeas AI',
  '/contact': 'Contact SmartSeas AI',
  '/request-a-demo': 'Book a Fleet Demo — SmartSeas AI',
  '/support': 'App Support — SmartSeas AI',
  '/trust-center': 'Trust Center — SmartSeas AI',
  '/privacy-policy': 'Privacy Policy — SmartSeas AI',
  '/posh-policy': 'POSH Policy — SmartSeas AI',
  '/terms': 'Terms & Conditions — SmartSeas AI',
};

export function App() {
  const path = useRoute();

  useEffect(() => {
    document.title = ROUTE_TITLES[path] ?? 'SmartSeas AI — Maritime AI & Fleet Intelligence';
  }, [path]);

  const renderPage = () => {
    switch (path) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/features':
        return <FeaturesPage />;
      case '/smartseas-ai-why-us':
      case '/why-smartseas':
        return <WhySmartSeasPage />;
      case '/solutions':
        return <SolutionsPage />;
      case '/integrations':
        return <IntegrationsPage />;
      case '/case-studies':
        return <CaseStudiesPage />;
      case '/case-studies-hand-steering-seizure-avoidance':
        return <CaseStudyDetailPage caseId="hand-steering" />;
      case '/case-studies-resolving-engine-rpm-fluctuations':
        return <CaseStudyDetailPage caseId="engine-rpm" />;
      case '/blog':
        return <BlogPage />;
      case '/webinars/cutting-vessel-downtime-with-ai':
        return <WebinarPage />;
      case '/pricing':
        return <PricingPage />;
      case '/contact':
        return <ContactPage />;
      case '/request-a-demo':
        return <RequestDemoPage />;
      case '/support':
        return <SupportPage />;
      case '/trust-center':
        return <TrustCenterPage />;
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/posh-policy':
        return <PoshPolicyPage />;
      case '/terms':
        return <TermsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-white">
        <Navbar />
        <main>{renderPage()}</main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
