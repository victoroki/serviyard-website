import React from 'react';

export default function QuickOverview() {
  const cards = [
    {
      icon: '🌾',
      title: 'Smart Agriculture',
      description: 'AI-driven precision farming and farm data systems for sustainable growth.',
    },
    {
      icon: '💻',
      title: 'System Management',
      description: 'Automation and digital management solutions for modern businesses.',
    },
    {
      icon: '⚕️',
      title: 'Data Science & Medicine',
      description: 'Data intelligence for medical innovation and advanced diagnostics.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div 
              key={index}
              className="group bg-white border border-slate-200 rounded-2xl p-8 hover:border-blue-300 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-2"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-800">{card.title}</h3>
              <p className="text-slate-600 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}