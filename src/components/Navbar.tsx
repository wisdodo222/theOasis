import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Landmark, HeartPulse, Coins, Users, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  // Watch scroll positions for shadow transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Health & Wellness', to: '/category/health-wellness', icon: HeartPulse, color: 'text-emerald-600' },
    { name: 'Finance', to: '/category/finance', icon: Coins, color: 'text-amber-600' },
    { name: 'Family', to: '/category/family', icon: Users, color: 'text-rose-500' }
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-md shadow-sm border-stone-200/80'
          : 'bg-[#FAFAF7] border-stone-200/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Logo & Tagline */}
          <Link
            id="navbar-brand-logo"
            to="/"
            className="flex flex-col group focus:outline-none focus:ring-2 focus:ring-teal-700 p-1.5 rounded-md"
            aria-label="the_Oasis Home"
          >
            <span className="font-serif text-2xl sm:text-3xl font-bold text-teal-800 tracking-tight leading-none group-hover:text-teal-700 transition-colors">
              the_Oasis
            </span>
            <span className="hidden sm:inline-block font-sans text-[10px] uppercase font-bold tracking-[0.16em] text-stone-500 mt-1 leading-none group-hover:text-stone-600">
              Your Guide to Living Your Best Life
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-1 items-center" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.to;
              return (
                <Link
                  id={`nav-link-${link.to.split('/').pop()}`}
                  key={link.to}
                  to={link.to}
                  className={`relative flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                    isActive
                      ? 'text-teal-900 bg-teal-50/50'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${link.color}`} />
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-bubble"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-teal-700"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Utilities (Search Bar Indicator & Mobile Menu Burger) */}
          <div className="flex items-center space-x-2">
            
            {/* Search link for quick keyboard triggers */}
            <Link
              id="nav-search-link"
              to="/category/health-wellness?focusSearch=true"
              className="p-2.5 text-stone-600 hover:text-stone-900 focus:outline-none focus:ring-2 focus:ring-teal-700 rounded-lg bg-stone-100/50 hover:bg-stone-100 transition-colors"
              aria-label="Search articles"
            >
              <Search className="w-4.5 h-4.5" />
            </Link>

            {/* Mobile hamburger button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 transition-colors"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-menu"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Accessible Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-white border-t border-stone-200 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              <span className="block px-3 text-[10px] uppercase font-bold tracking-widest text-stone-400 mb-2">
                Explore Categories
              </span>
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.to;
                return (
                  <Link
                    id={`mobile-nav-link-${link.to.split('/').pop()}`}
                    key={link.to}
                    to={link.to}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-xl text-base font-semibold focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                      isActive
                        ? 'bg-teal-50 text-teal-900'
                        : 'text-stone-700 hover:bg-stone-50 hover:text-stone-900'
                    }`}
                  >
                    <div className="p-1.5 bg-stone-100 rounded-md">
                      <Icon className={`w-4 h-4 ${link.color}`} />
                    </div>
                    <span>{link.name}</span>
                  </Link>
                );
              })}
              
              <div className="pt-4 border-t border-stone-100 px-3">
                <span className="block text-xs font-serif text-stone-500 italic">
                  "Your Guide to Living Your Best Life"
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
