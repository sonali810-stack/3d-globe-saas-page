import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FeaturesBackground from './components/FeaturesBackground';
import PricingBackground from './components/PricingBackground';
import AboutBackground from './components/AboutBackground';
import ContactBackground from './components/ContactBackground';

import Home from './pages/Home';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';

const App = () => {
  const location = useLocation();

  const renderBackground = () => {
    switch (location.pathname) {
      case '/features':
        return <FeaturesBackground />;
      case '/pricing':
        return <PricingBackground />;
      case '/about':
        return <AboutBackground />;
      case '/contact':
        return <ContactBackground />;
      default:
        return null;
    }
  };

  return (
    <div className="app-root">
      {renderBackground()}
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
