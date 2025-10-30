import React, { useState, useEffect } from 'react';

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800/50 shadow-lg' 
        : 'bg-slate-950/50 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="text-2xl font-serif font-bold tracking-wide hover:text-blue-400 transition-colors">
            SERVIYARD
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Home</a>
            <a href="#about" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">About</a>
            <a href="#divisions" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Divisions</a>
            <a href="#contact" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Contact</a>
            <a href="#contact" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50">
              Get in Touch
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800/50 transition-colors text-white"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900/98 backdrop-blur-md border-t border-slate-800/50">
          <div className="px-4 py-6 space-y-4">
            <a href="#home" onClick={() => setMenuOpen(false)} className="block text-slate-300 hover:text-white transition-colors py-2">Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="block text-slate-300 hover:text-white transition-colors py-2">About</a>
            <a href="#divisions" onClick={() => setMenuOpen(false)} className="block text-slate-300 hover:text-white transition-colors py-2">Divisions</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block text-slate-300 hover:text-white transition-colors py-2">Contact</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-center font-medium transition-colors mt-4">
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}