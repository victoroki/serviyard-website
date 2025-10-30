import React from 'react';

export default function VisionVideo({ videoSrc }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Video Container */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl mb-12 bg-white">
          <video 
            className="w-full h-auto"
            src={videoSrc}
            autoPlay 
            muted 
            loop 
            playsInline
          />
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-lg border border-slate-200 shadow-md">
            <p className="text-xl md:text-2xl font-serif italic text-slate-800">
              "Technology that understands life."
            </p>
          </div>
        </div>

        {/* Text Content */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-lg text-slate-600 leading-relaxed mb-4">
            Every project we undertake at Serviyard is guided by purpose, precision, and progress — empowering the next generation of innovation across Africa and beyond.
          </p>
          <p className="text-sm text-slate-500 italic">
            {/* (Replace with your own Serviyard promotional video) */}
          </p>
        </div>
      </div>
    </section>
  );
}