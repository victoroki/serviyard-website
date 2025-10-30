import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-6 text-slate-900">
          About Serviyard
        </h2>
        <p className="text-lg text-slate-600 text-center mb-16 max-w-4xl mx-auto leading-relaxed">
          Serviyard is a forward-thinking African tech startup dedicated to transforming industries through innovation. We integrate Smart Agriculture, intelligent System Management, and advanced Data Science to build a sustainable future.
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-white border border-slate-200 rounded-2xl p-10 hover:border-blue-300 transition-all duration-300 shadow-sm">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600">Mission</h3>
            <p className="text-slate-700 leading-relaxed text-lg">
              To use intelligence and technology to empower people, industries, and communities across Africa and beyond.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-10 hover:border-blue-300 transition-all duration-300 shadow-sm">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600">Vision</h3>
            <p className="text-slate-700 leading-relaxed text-lg">
              To become Africa's leading powerhouse in smart innovation and human-centered technology solutions.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm">
          <h3 className="text-2xl font-semibold mb-6 text-slate-900">Core Values</h3>
          <div className="flex flex-wrap justify-center gap-6 text-lg">
            <span className="flex items-center text-slate-700">
              <span className="text-blue-600 mr-2">✓</span>Innovation
            </span>
            <span className="flex items-center text-slate-700">
              <span className="text-blue-600 mr-2">✓</span>Intelligence
            </span>
            <span className="flex items-center text-slate-700">
              <span className="text-blue-600 mr-2">✓</span>Integrity
            </span>
            <span className="flex items-center text-slate-700">
              <span className="text-blue-600 mr-2">✓</span>Sustainability
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}