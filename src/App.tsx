import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import IndustryTabs from './components/IndustryTabs';
import Proof from './components/Proof';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import DemoForm from './components/DemoForm';
import Footer from './components/Footer';
import OnePagerModal from './components/OnePagerModal';

export type IndustryTab = 'government' | 'corporate';

function App() {
  const [activeIndustryTab, setActiveIndustryTab] = useState<IndustryTab>('government');
  const [demoInterest, setDemoInterest] = useState<string>('');
  const [isOnePagerOpen, setIsOnePagerOpen] = useState(false);

  const navigateToSolution = (tab: IndustryTab) => {
    setActiveIndustryTab(tab);
    const el = document.getElementById('solutions');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToDemo = (interest?: string) => {
    if (interest) {
      setDemoInterest(interest);
    }
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <Header
        onSelectSolution={navigateToSolution}
        onBookDemo={() => navigateToDemo()}
      />
      <main>
        <Hero
          onBookDemo={() => navigateToDemo()}
          onOpenOnePager={() => setIsOnePagerOpen(true)}
        />
        <Benefits />
        <HowItWorks />
        <Features />
        <IndustryTabs
          activeTab={activeIndustryTab}
          onTabChange={setActiveIndustryTab}
          onRequestDemo={(interest) => navigateToDemo(interest)}
        />
        <Proof />
        <Pricing onSelectPlan={(interest) => navigateToDemo(interest)} />
        <FAQ />
        <DemoForm initialInterest={demoInterest} />
      </main>
      <Footer
        onSelectSolution={navigateToSolution}
        onBookDemo={() => navigateToDemo()}
        onOpenOnePager={() => setIsOnePagerOpen(true)}
      />
      <OnePagerModal
        isOpen={isOnePagerOpen}
        onClose={() => setIsOnePagerOpen(false)}
        onBookDemo={() => {
          setIsOnePagerOpen(false);
          navigateToDemo('Executive Brief Follow-up');
        }}
      />
    </div>
  );
}

export default App;
