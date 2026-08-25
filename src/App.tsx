import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import OfferPage from './pages/OfferPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';

function AppShell() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="min-h-dvh flex flex-col bg-[#131618] text-[#e5e7eb]">
      <Header />
      <main className={`flex-grow ${isHome ? '' : 'pt-24'}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/o-nas" element={<AboutPage />} />
          <Route path="/oferta" element={<OfferPage />} />
          <Route path="/oferta/archery-tag" element={<Navigate to="/oferta/arrowtag" replace />} />
          <Route path="/oferta/:slug" element={<ServiceDetailPage />} />
          <Route path="/cennik" element={<PricingPage />} />
          <Route path="/kontakt" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppShell />
    </Router>
  );
}
