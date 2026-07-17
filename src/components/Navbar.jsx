import { useState, useEffect } from 'react';
import { Sprout, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ currentView, setCurrentView, activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home', type: 'view' },
    { name: 'Features', id: 'features', type: 'scroll' },
    { name: 'Farmer Stories', id: 'stories', type: 'scroll' },
    { name: 'About', id: 'about', type: 'scroll' },
    { name: 'Dashboard', id: 'dashboard', type: 'view' },
  ];

  const handleLinkClick = (link) => {
    setIsOpen(false);
    if (link.type === 'view') {
      setCurrentView(link.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentView('home');
      // Delay slightly if we are changing view to allow home to render before scrolling
      setTimeout(() => {
        const element = document.getElementById(link.id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, currentView !== 'home' ? 100 : 0);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/80 py-4 shadow-lg shadow-black/20'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleLinkClick({ id: 'home', type: 'view' })}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-all duration-300">
              <Sprout className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-emerald-400">
              EcoNourish
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80">
            {navLinks.map((link) => {
              const isActive = 
                (link.type === 'view' && currentView === link.id) ||
                (link.type === 'scroll' && currentView === 'home' && activeSection === link.id);
              
              return (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </button>
              );
            })}
          </div>

          {/* Action CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => handleLinkClick({ id: 'dashboard', type: 'view' })}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 ${
                currentView === 'dashboard'
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold hover:brightness-110'
              }`}
            >
              <span>{currentView === 'dashboard' ? 'In Dashboard' : 'Generate QR'}</span>
              {currentView !== 'dashboard' && <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = 
                  (link.type === 'view' && currentView === link.id) ||
                  (link.type === 'scroll' && currentView === 'home' && activeSection === link.id);

                return (
                  <button
                    key={link.name}
                    onClick={() => handleLinkClick(link)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-500/10 text-emerald-400 font-semibold border-l-4 border-emerald-500'
                        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-slate-900">
                <button
                  onClick={() => handleLinkClick({ id: 'dashboard', type: 'view' })}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold px-4 py-3 rounded-xl transition-all duration-300"
                >
                  <span>Generate QR Code</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
