import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { useRoute } from './lib/router';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { WhySmartSeasPage } from './pages/WhySmartSeasPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ContactPage } from './pages/ContactPage';
import { PricingPage } from './pages/PricingPage';
import { BlogPage } from './pages/BlogPage';
import { SupportPage } from './pages/SupportPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'SmartSeas AI — Maritime AI for Faster Fleet Troubleshooting',
  '/about': 'About SmartSeas AI — Turning Maritime Knowledge Into Actionable Intelligence',
  '/solutions': 'Solutions & Features — SmartSeas AI',
  '/why-smartseas': 'Why SmartSeas AI — Purpose-Built Maritime Intelligence',
  '/case-studies': 'Case Studies — SmartSeas AI',
  '/contact': 'Contact SmartSeas AI',
  '/request-a-demo': 'Schedule a Fleet Demo — SmartSeas AI',
  '/pricing': 'Pricing Plans — SmartSeas AI',
  '/blog': 'Blog & Insights — SmartSeas AI',
  '/support': 'App Support — SmartSeas AI',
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
      case '/solutions':
        return <SolutionsPage />;
      case '/why-smartseas':
        return <WhySmartSeasPage />;
      case '/case-studies':
        return <CaseStudiesPage />;
      case '/contact':
        return <ContactPage />;
      case '/request-a-demo':
        return <ContactPage demoMode />;
      case '/pricing':
        return <PricingPage />;
      case '/blog':
        return <BlogPage />;
      case '/support':
        return <SupportPage />;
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
