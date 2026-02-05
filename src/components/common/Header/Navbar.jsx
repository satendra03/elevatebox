
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Curriculum', href: '#curriculum' },
    { name: 'Job Support', href: '#job-support' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Fee', href: '#fee' },
    { name: 'FAQs', href: '#faqs' },
  ];

  return (
    <nav 
      className={`sticky top-0 z-50 w-full transition-all duration-300 bg-white border-b border-gray-100 ${
        isScrolled ? 'shadow-sm py-2' : 'py-3'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="shrink-0 flex items-center gap-2 cursor-pointer">
             <div className="flex flex-col leading-none">
                {/* <span className="text-xl font-bold text-[#4B3DE3] tracking-tight">NXT WAVE</span> */}
                {/* <span className="text-lg font-bold text-[#4B3DE3] tracking-wider opacity-90">INTENSIVE</span> */}
                <img src="/images/logo.webp" alt="logo" />
             </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-[#4B3DE3] text-sm font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            <a href="#login" className="flex items-center gap-1 text-[#4B3DE3] font-bold text-sm hover:gap-2 transition-all">
                Login <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out bg-white border-b border-gray-100 ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-4 pb-4 pt-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block py-3 text-base font-medium text-gray-600 hover:text-[#4B3DE3] border-b border-gray-50"
            >
              {link.name}
            </a>
          ))}
          <a href="#login" className="block py-3 text-base font-bold text-[#4B3DE3]">
             Login &rarr;
          </a>
        </div>
      </div>
    </nav>
  );
}
