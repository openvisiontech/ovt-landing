import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Layers, Bot } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#hero' },
    { name: 'Uli SDK', href: '#uli-sdk' },
    { name: 'Uli Kaya', href: '#uli-kaya' },
    { name: 'Ecosystem', href: '#ecosystem' },
    { name: 'Defense & About', href: '#federal' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-gray-200/80'
          : 'bg-white/85 backdrop-blur-sm py-4 border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#hero" className="flex items-center gap-2.5 group">
              <img
                src="/ovt-logo-icon.PNG"
                alt="OVT Logo"
                className="w-9 h-9 object-contain group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="font-bold text-lg sm:text-xl tracking-tight text-primary leading-tight">
                  Open Vision Technology<span className="text-secondary">, LLC.</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                  Physical AI &bull; Autonomous Systems
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-secondary font-medium transition-colors text-sm"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Product Quick Portals */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="https://www.ulisdk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-secondary/10 hover:bg-secondary hover:text-white text-secondary font-semibold text-xs transition-all border border-secondary/30"
            >
              <Layers className="w-3.5 h-3.5" />
              ulisdk.com
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
            <a
              href="https://www.ulikaya.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-slate-800 text-white font-semibold text-xs transition-all shadow-sm"
            >
              <Bot className="w-3.5 h-3.5 text-accent" />
              ulikaya.com
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-600 hover:text-primary focus:outline-none p-1.5"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0 mt-3 py-4 px-6 flex flex-col space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-secondary font-medium text-base py-1"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row gap-2.5">
            <a
              href="https://www.ulisdk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-secondary text-white font-semibold text-sm"
            >
              <Layers className="w-4 h-4" />
              Explore Uli SDK (ulisdk.com)
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.ulikaya.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-primary text-white font-semibold text-sm"
            >
              <Bot className="w-4 h-4 text-accent" />
              Meet Uli Kaya (ulikaya.com)
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
