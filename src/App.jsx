import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Loader from './components/Loader';
import Hero from './components/Hero';
import CollectionCarousel from './components/CollectionCarousel';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import SearchResults from './components/SearchResults';
import './App.css';

function AppContent() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Simulate premium loading experience
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="app-wrapper">
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          <main className="main-content">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={
                <>
                  <CollectionCarousel />
                  <Hero />
                  <ProductGrid limit={4} title="Fresh Threads" />
                </>
              } />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/category/:cat" element={<ProductGrid />} />
            </Routes>
          </main>

          <footer className="footer">
            <div className="container footer-inner">
              <div className="footer-brand">
                <img
                  src="/logo-text.png"
                  className="footer-logo"
                  alt="House of Threads"
                  onError={(e) => e.target.style.display = 'none'}
                />
                <p className="footer-desc">
                  Redefining the digital shopping experience for the next generation. Premium threads, futuristic vision.
                </p>
              </div>
              <div>
                <h4 className="footer-links-title">Explore</h4>
                <ul className="footer-links">
                  <li><a href="/" className="footer-link">Collections</a></li>
                  <li><a href="/category/men" className="footer-link">Men</a></li>
                  <li><a href="/category/women" className="footer-link">Women</a></li>
                </ul>
              </div>
              <div className="footer-contact-v2">
                <h4 className="footer-links-title">Contact</h4>
                <a href="https://wa.me/919131296119" target="_blank" rel="noreferrer" className="footer-link">
                  +91 91312 96119
                </a>
                <a href="mailto:support@houseofthreads.com" className="footer-link">
                  support@houseofthreads.com
                </a>
              </div>
            </div>
            <div className="container footer-bottom">
              <p>&copy; 2026 House of Threads. All Rights Reserved.</p>
              <p>Designed for the Future.</p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
