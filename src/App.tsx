import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';
import HeroSection from './components/HeroSection';
import TOCSection from './components/TOCSection';
import SystemSection from './components/SystemSection';
import ReservationSection from './components/ReservationSection';
import ChoiceSection from './components/ChoiceSection';
import PriceSection from './components/PriceSection';
import FAQSection from './components/FAQSection';
import FloatingCallButton from './components/FloatingCallButton';

function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-black">
        <SEO />
        <HeroSection />
        <TOCSection />
        <SystemSection />
        <ReservationSection />
        <ChoiceSection />
        <PriceSection />
        <FAQSection />
        <FloatingCallButton />
      </div>
    </HelmetProvider>
  );
}

export default App;
