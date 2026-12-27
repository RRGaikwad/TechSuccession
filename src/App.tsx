import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { useEffect } from 'react';
import { trackEvent } from './firebase';
import Home from './pages/Home';
import { PortfolioProvider } from './context/PortfolioContext';

const PageTracker = () => {
  const location = useLocation();

  useEffect(() => {
    const id = window.setTimeout(() => {
      trackEvent('page_view', { page_path: location.pathname });
    }, 1500);
    return () => window.clearTimeout(id);
  }, [location]);

  return null;
};

export default function App() {
  return (
    <PortfolioProvider>
      <Router>
        <PageTracker />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Analytics />
      </Router>
    </PortfolioProvider>
  );
}
