import React from 'react';

export default function Footer({ onNewsletterSubmit }) {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4 text-white">SERVIYARD</h3>
            <p className="text-slate-400 text-sm italic">"Intelligence. Innovation. Impact."</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-3">
              <a href="#home" className="block text-slate-400 hover:text-white transition-colors text-sm">Home</a>
              <a href="#about" className="block text-slate-400 hover:text-white transition-colors text-sm">About</a>
              <a href="#divisions" className="block text-slate-400 hover:text-white transition-colors text-sm">Divisions</a>
              <a href="#contact" className="block text-slate-400 hover:text-white transition-colors text-sm">Contact</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href="mailto:hello@serviyard.com" className="flex items-center text-slate-400 hover:text-white transition-colors">
                <span className="mr-2">📧</span>
                hello@serviyard.com
              </a>
              <a href="tel:+00000000000" className="flex items-center text-slate-400 hover:text-white transition-colors">
                <span className="mr-2">📞</span>
                +00 0000 000 000
              </a>
              <div className="flex items-center text-slate-400">
                <span className="mr-2">📍</span>
                Africa
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-blue-400 transition-colors">🔗</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-blue-400 transition-colors">✖️</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-blue-400 transition-colors">📷</a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe for updates and insights.</p>
            <div className="space-y-3">
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <button 
                onClick={onNewsletterSubmit}
                type="button"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/50 text-center">
          <p className="text-slate-500 text-sm">© 2025 Serviyard. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}