import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '关于我们', href: '#about' },
    { name: '核心服务', href: '#services' },
    { name: '合作优势', href: '#why-us' },
    { name: '全球案例', href: '#global' },
    { name: '联系我们', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-navy-950/90 backdrop-blur-md shadow-lg py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Brand Name - Logo Image + Text */}
          <a href="#" className="group flex items-center gap-3">
            <img 
              src="https://i.postimg.cc/Lgtr8xFm/bai-nian-dan-biao-tou-ming-di-jin-long.png" 
              alt="百年海外 Logo" 
              className="h-10 w-auto object-contain drop-shadow-md group-hover:brightness-110 transition-all"
            />
            <span className={`text-2xl font-serif font-bold tracking-widest transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-white'}`}>
              <span className="text-gold-500 group-hover:text-gold-400 transition-colors">百年</span>海外
            </span>
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm uppercase tracking-wider text-gray-300 hover:text-white font-medium transition-colors duration-300 group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gold-400 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute w-full bg-navy-950/95 backdrop-blur-xl border-t border-white/10 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-4 py-3 text-base font-medium text-gray-300 hover:text-gold-400 hover:bg-white/5 rounded-lg transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;