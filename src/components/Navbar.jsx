import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'الرئيسية', href: '#home' },
    { name: 'منتجاتنا', href: '#services' },
    { name: 'أنواع الخشب', href: '#wood-types' },
    { name: 'معرض الأعمال', href: '#gallery' },
    { name: 'عن المصنع', href: '#about' },
    { name: 'تواصل معنا', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="/images/Logo-removebg-preview (1).png" alt="Logo" className="h-12 w-auto object-contain drop-shadow-md" />
            <div className={`text-3xl font-bold tracking-wider transition-colors hidden sm:block ${isScrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}>
              الفادي
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 space-x-reverse items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`transition-colors font-medium text-lg ${isScrolled ? 'text-dark hover:text-primary' : 'text-white hover:text-accent drop-shadow-sm'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/201279781350"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-dark text-white px-6 py-2 rounded-full transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              تواصل عبر واتساب
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`focus:outline-none ${isScrolled ? 'text-dark' : 'text-white'}`}>
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="w-full text-center py-3 text-dark hover:text-primary border-b border-gray-100 last:border-none font-medium text-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/201279781350"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11/12 mt-4 text-center bg-primary hover:bg-dark text-white px-6 py-3 rounded-md transition-colors font-semibold shadow-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            تواصل عبر واتساب
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
