import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Determine if we are on a page that needs a solid background immediately (not home)
  const isHome = location.pathname === '/';
  
  // Navbar style logic: Force solid background if scrolled, not home, or menu is open
  const navClasses = `fixed top-0 w-full z-50 transition-all duration-300 ease-in-out border-b ${
    isScrolled || !isHome || isMobileMenuOpen
      ? 'bg-slate-950/90 backdrop-blur-md border-slate-800 py-3'
      : 'bg-transparent border-transparent py-5'
  }`;

  const linkClasses = "text-slate-300 hover:text-white font-medium transition-colors text-sm tracking-wide";
  const mobileLinkClasses = "block text-slate-300 hover:text-white font-medium text-lg py-3 border-b border-slate-800/50";

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav className={navClasses}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group z-50" onClick={closeMenu}>
          <div className="w-8 h-8 bg-gradient-to-tr from-brand-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-all">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            ContractAI
          </span>
        </Link>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/product" className={linkClasses}>Product</Link>
          <Link to="/pricing" className={linkClasses}>Pricing</Link>
          <Link to="/about" className={linkClasses}>About</Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block text-slate-300 hover:text-white font-medium text-sm transition-colors">
            Log in
          </button>
          <Link 
            to="/product"
            className="bg-white text-slate-900 hover:bg-brand-50 px-4 py-2 md:px-5 md:py-2 rounded-full text-sm font-semibold transition-all transform hover:scale-105 shadow-lg shadow-white/10"
            onClick={closeMenu}
          >
            Sign up
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-300 hover:text-white p-1 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      </nav>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-xl">
          <div className="pt-24 px-6 flex flex-col gap-4 h-full">
            <Link to="/product" className={mobileLinkClasses} onClick={closeMenu}>Product</Link>
            <Link to="/pricing" className={mobileLinkClasses} onClick={closeMenu}>Pricing</Link>
            <Link to="/about" className={mobileLinkClasses} onClick={closeMenu}>About</Link>
            <button className="text-left text-slate-300 hover:text-white font-medium text-lg py-3" onClick={closeMenu}>
              Log in
            </button>
            <Link 
              to="/product" 
              className="mt-auto mb-6 text-center bg-white text-slate-900 py-3 rounded-full font-semibold shadow-lg shadow-white/20"
              onClick={closeMenu}
            >
              Start Free Review
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
