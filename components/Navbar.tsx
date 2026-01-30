import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_ITEMS, COMPANY_PHONE, COMPANY_NAME } from '../constants';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm py-4 border-b border-gray-100'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
           {/* Logo Representation based on description */}
           <div className="w-12 h-12 rounded-full border-2 border-tfs-blue flex items-center justify-center bg-white shrink-0">
              <span className="font-extrabold text-2xl italic text-tfs-blue" style={{ fontFamily: 'serif' }}>T</span>
              <span className="font-extrabold text-2xl italic text-tfs-orange -ml-1" style={{ fontFamily: 'serif' }}>F</span>
              <span className="font-extrabold text-2xl italic text-tfs-blue -ml-1" style={{ fontFamily: 'serif' }}>S</span>
           </div>
           <div className="hidden md:block">
             <h1 className="text-xl font-bold text-tfs-blue tracking-tight leading-tight">TRENDING</h1>
             <p className="text-xs font-semibold text-tfs-orange tracking-widest uppercase">Facility Services</p>
           </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path}
              className={({ isActive }) => 
                `text-sm font-semibold uppercase tracking-wide hover:text-tfs-orange transition-colors ${isActive ? 'text-tfs-blue underline underline-offset-4 decoration-2 decoration-tfs-orange' : 'text-gray-600'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="flex items-center text-tfs-blue font-semibold text-sm">
            <Phone className="w-4 h-4 mr-2 text-tfs-orange" />
            <a href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`}>{COMPANY_PHONE}</a>
          </div>
          <Button onClick={() => navigate('/contact')} size="sm" variant="primary">
            Get a Quote
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-tfs-blue p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute top-full left-0 w-full shadow-xl">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            {NAV_ITEMS.map((item) => (
              <NavLink 
                key={item.path} 
                to={item.path}
                className={({ isActive }) => 
                  `block py-2 text-lg font-medium ${isActive ? 'text-tfs-orange' : 'text-gray-700'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-gray-100">
               <Button onClick={() => navigate('/contact')} fullWidth variant="primary">
                Get a Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};