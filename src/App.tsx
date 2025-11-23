import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { AdvisoryPage } from './pages/AdvisoryPage';
import { StrategyIQPage } from './pages/StrategyIQPage';
import { ScopeIQPage } from './pages/ScopeIQPage';
import { ServicesPage } from './pages/ServicesPage';

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <ExpertiseSection />
      <CTASection />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-text-primary">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/advisory" element={<AdvisoryPage />} />
            <Route path="/strategy-iq" element={<StrategyIQPage />} />
            <Route path="/scope-iq" element={<ScopeIQPage />} />
            <Route path="/services" element={<ServicesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
