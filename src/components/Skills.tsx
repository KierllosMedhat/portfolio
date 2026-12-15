import { useState } from 'react';
import { skills, categories } from '../data/skills';
import { useLanguage } from '../contexts/LanguageContext';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { t } = useLanguage();

  const filtered = activeCategory === 'All'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  const categoryColors: Record<string, string> = {
    All: 'bg-blue-500 text-white border-blue-500',
    Backend: 'bg-green-500 text-white border-green-500',
    Frontend: 'bg-yellow-500 text-slate-900 border-yellow-500',
    Database: 'bg-red-500 text-white border-red-500',
    Tools: 'bg-purple-500 text-white border-purple-500',
  };

  const inactiveCategoryColors: Record<string, string> = {
    All: 'text-blue-400 border-blue-500/30 hover:bg-blue-500/10',
    Backend: 'text-green-400 border-green-500/30 hover:bg-green-500/10',
    Frontend: 'text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/10',
    Database: 'text-red-400 border-red-500/30 hover:bg-red-500/10',
    Tools: 'text-purple-400 border-purple-500/30 hover:bg-purple-500/10',
  };

  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">{t.skills.sectionLabel}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {t.skills.title}{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              {t.skills.titleHighlight}
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full mx-auto mb-8" />

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                  activeCategory === cat
                    ? categoryColors[cat]
                    : `bg-transparent ${inactiveCategoryColors[cat]}`
                }`}
              >
                {t.skills.categories[cat as keyof typeof t.skills.categories] || cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5">
          {filtered.map((skill) => (
            <div
              key={skill.name}
              className="group relative p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-600 hover:-translate-y-2 transition-all duration-300 cursor-default"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at 50% 0%, ${skill.color}15, transparent 70%)` }}
              />
              <div className="relative flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-slate-800 border border-slate-700 group-hover:border-slate-600 p-2.5 flex items-center justify-center transition-colors">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className={`w-full h-full object-contain ${skill.invert ? 'brightness-0 invert' : ''}`}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{skill.name}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{t.skills.categories[skill.category as keyof typeof t.skills.categories] || skill.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
