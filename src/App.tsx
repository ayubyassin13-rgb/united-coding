import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Python } from './pages/Python';
import { AdobeAnimate } from './pages/AdobeAnimate';
import { CapCut } from './pages/CapCut';
import { Toaster } from 'sonner';
import { trackVisit } from './lib/analytics';

type Page = 'home' | 'python' | 'adobe' | 'capcut';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    // Track the visit whenever the page changes
    trackVisit(currentPage);
    // Scroll to top on page change
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'python':
        return <Python />;
      case 'adobe':
        return <AdobeAnimate />;
      case 'capcut':
        return <CapCut />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Toaster position="top-center" richColors />
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="pt-16">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}