import { Server, Shield, Zap, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const highlights = [
    { icon: Server, title: t.about.highlight1Title, desc: t.about.highlight1Desc, bg: 'bg-blue-500/10', border: 'border-blue-500/20', iconColor: 'text-blue-400' },
    { icon: Shield, title: t.about.highlight2Title, desc: t.about.highlight2Desc, bg: 'bg-red-500/10', border: 'border-red-500/20', iconColor: 'text-red-400' },
    { icon: Zap, title: t.about.highlight3Title, desc: t.about.highlight3Desc, bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', iconColor: 'text-yellow-400' },
    { icon: Users, title: t.about.highlight4Title, desc: t.about.highlight4Desc, bg: 'bg-green-500/10', border: 'border-green-500/20', iconColor: 'text-green-400' },
  ];

  const stats = [
    { value: t.about.stat1Value, label: t.about.stat1Label, color: 'text-blue-400' },
    { value: t.about.stat2Value, label: t.about.stat2Label, color: 'text-green-400' },
    { value: t.about.stat3Value, label: t.about.stat3Label, color: 'text-yellow-400' },
    { value: t.about.stat4Value, label: t.about.stat4Label, color: 'text-red-400' },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">{t.about.sectionLabel}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {t.about.title}{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {t.about.titleHighlight}
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">{t.about.subtitle}</h3>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div key={item.title} className={`p-5 rounded-2xl ${item.bg} border ${item.border} hover:scale-105 transition-transform duration-200`}>
                <div className={`w-10 h-10 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center mb-3`}>
                  <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>
                <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors">
              <p className={`text-4xl font-black ${stat.color} mb-1`}>{stat.value}</p>
              <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
