import React from 'react';

export default function Contact({ onSubmit }) {
  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-6 text-slate-900">
          Let's Build the Future Together
        </h2>
        <p className="text-lg text-slate-600 text-center mb-16 max-w-3xl mx-auto">
          Reach out to collaborate, partner, or learn more about how Serviyard can transform your vision into reality.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-10 shadow-sm">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                  placeholder="Tell us about your idea"
                />
              </div>

              <button 
                onClick={onSubmit}
                type="button"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
              >
                Send Message
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-blue-300 transition-all duration-300 shadow-sm">
              <h3 className="text-xl font-semibold mb-6 text-slate-900">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-blue-600 mr-4 mt-1 text-xl">📧</span>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Email</p>
                    <a href="mailto:hello@serviyard.com" className="text-slate-800 hover:text-blue-600 transition-colors">
                      hello@serviyard.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-blue-600 mr-4 mt-1 text-xl">📞</span>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Phone</p>
                    <a href="tel:+00000000000" className="text-slate-800 hover:text-blue-600 transition-colors">
                      +00 0000 000 000
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-blue-600 mr-4 mt-1 text-xl">📍</span>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Location</p>
                    <p className="text-slate-800">Africa</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-blue-300 transition-all duration-300 shadow-sm">
              <h3 className="text-xl font-semibold mb-6 text-slate-900">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-white border border-slate-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 text-2xl">
                  🔗
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-white border border-slate-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 text-2xl">
                  ✖️
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-white border border-slate-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 text-2xl">
                  📷
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}