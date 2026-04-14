import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Approach', path: '/approach' },
    { name: 'Capability Statement', path: '/capability-statement' },
    { name: 'About', path: '/about' },
    { name: 'Leadership', path: '/leadership' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-4'
          : 'py-6'
      }`}
      style={
        !isScrolled
          ? {
              background:
                'linear-gradient(to bottom, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.10) 60%, transparent 100%)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              boxShadow: '0 2px 24px 0 rgba(255,255,255,0.06)',
            }
          : undefined
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center group py-1">
            <BrandLogo 
              className="h-9 sm:h-11 md:h-12" 
              isScrolled={isScrolled} 
              pathname={location.pathname} 
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const isTransparentHome = !isScrolled && location.pathname === '/';
              
              let textColorClass = 'text-brand-muted hover:text-blue-600';
              if (isActive) {
                textColorClass = 'text-blue-600';
              } else if (isTransparentHome) {
                textColorClass = 'text-slate-200 hover:text-white';
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold transition-colors ${textColorClass}`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className={`${
                !isScrolled && location.pathname === '/' 
                  ? 'bg-white text-brand-text hover:bg-slate-100' 
                  : 'bg-brand-text text-white hover:bg-blue-600'
              } px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-md hover:-translate-y-0.5`}
            >
              Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`transition-colors ${
                !isScrolled && location.pathname === '/' ? 'text-white hover:text-blue-200' : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Open State */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 absolute w-full left-0 top-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-semibold text-brand-muted hover:text-blue-600 hover:bg-slate-50"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block mt-4 text-center bg-gradient-accent text-white px-5 py-3 rounded-lg font-medium text-base hover:opacity-90 transition-opacity"
            >
              Schedule Consultation
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
