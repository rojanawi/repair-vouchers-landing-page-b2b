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

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <HowItWorks />
        <Features />
        <IndustryTabs />
        <Proof />
        <Pricing />
        <FAQ />
        <DemoForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
