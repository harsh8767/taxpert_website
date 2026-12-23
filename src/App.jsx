import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollProgress } from './components/MotionPrimitives';
import MobileQuickBar from './components/MobileQuickBar';
import Home from './pages/Home';
import './App.css';

// Route-level code splitting for secondary pages (keeps initial Home bundle lean)
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const Team = lazy(() => import('./pages/Team'));
const Contact = lazy(() => import('./pages/Contact'));
const Industries = lazy(() => import('./pages/Industries'));
const Insights = lazy(() => import('./pages/Insights'));

const RouteFallback = () => (
  <div
    className="min-h-screen bg-[var(--paper)] text-[var(--navy)] flex items-center justify-center px-6"
    role="status"
    aria-live="polite"
  >
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="w-9 h-9 rounded-full border-2 border-[var(--rule)] border-t-[var(--copper)] animate-spin" />
      <span className="tx-mono text-[11px] uppercase tracking-[0.22em] text-[var(--slate)]">
        Loading TAXPERTS...
      </span>
    </div>
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AnimatedRoutes = () => {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="tx-page-enter">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/insights" element={<Insights />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <Router>
      <a href="#main-content" className="tx-skip-link">
        Skip to main content
      </a>
      <div className="tx-grain" aria-hidden="true" />
      <ScrollProgress />
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <AnimatedRoutes />
      </Suspense>
      <MobileQuickBar />
    </Router>
  );
}

export default App;
