import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Page Views
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ArticlePage from './pages/ArticlePage';

export default function App() {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-[#FAFAF7] text-[#222222] selection:bg-teal-100 selection:text-teal-900">
        
        {/* Sticky Global Navigation */}
        <Navbar />

        {/* Dynamic Route Content */}
        <main id="main-content-area" className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:categorySlug" element={<CategoryPage />} />
            <Route path="/article/:articleId" element={<ArticlePage />} />
            
            {/* Safe Fallback Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer Block */}
        <Footer />

        {/* Scroll helper tracking path transitions and active back-to-top actions */}
        <ScrollToTop />

      </div>
    </HashRouter>
  );
}
