import React from 'react';

export default function Hero({ videoSrc }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video 
        className="absolute inset-0 w-full h-full object-cover"
        src={videoSrc}
        autoPlay 
        muted 
        loop 
        playsInline
        style={{ filter: 'brightness(0.7)' }}
      />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-slate-900/15 to-slate-900/30"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white drop-shadow-2xl">
          Engineering Africa's Future
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
          Innovation in Agriculture, Systems, and Medicine
        </p>
        <a 
          href="#divisions" 
          className="inline-flex items-center bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50 hover:-translate-y-1"
        >
          Explore Serviyard
          <span className="ml-2">→</span>
        </a>
      </div>
    </section>
  );
}