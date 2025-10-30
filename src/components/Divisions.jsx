import React from 'react';

export default function Divisions() {
  const divisions = [
    {
      icon: '🌾',
      title: 'Smart Agriculture',
      description: 'We build intelligent systems that monitor, predict, and improve agricultural productivity through AI and data. Our goal is to make farming more efficient, sustainable, and profitable for the next generation.',
      hoverColor: 'hover:border-green-500/50 hover:shadow-green-500/10',
    },
    {
      icon: '💻',
      title: 'System Management',
      description: 'We design software solutions that streamline and automate business processes, helping organizations operate intelligently and adapt to the digital transformation era.',
      hoverColor: 'hover:border-blue-500/50 hover:shadow-blue-500/10',
    },
    {
      icon: '⚕️',
      title: 'Data Science & Medicine',
      description: 'We apply data science and AI to enhance healthcare systems, research, and diagnostics — bridging data and medicine for better patient outcomes and medical breakthroughs.',
      hoverColor: 'hover:border-red-500/50 hover:shadow-red-500/10',
    },
  ];

  return (
    <section id="divisions" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-6 text-slate-900">
          Our Divisions
        </h2>
        <p className="text-lg text-slate-600 text-center mb-16 max-w-3xl mx-auto">
          Three specialized divisions working in harmony to drive innovation across critical sectors
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {divisions.map((division, index) => (
            <div 
              key={index}
              className={`bg-white border border-slate-200 rounded-2xl p-10 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-2 ${division.hoverColor}`}
            >
              <div className="text-6xl mb-6">{division.icon}</div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-800">{division.title}</h3>
              <p className="text-slate-600 leading-relaxed">{division.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}