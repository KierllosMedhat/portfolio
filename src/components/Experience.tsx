import { useState } from 'react';
import { Briefcase, GraduationCap, CheckCircle2, Building2, Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Experience() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <section id="experience" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-400 font-semibold text-sm uppercase tracking-widest mb-3">{t.experience.sectionLabel}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {t.experience.title}{' '}
            {t.experience.titleHighlight && (
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {t.experience.titleHighlight}
              </span>
            )}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-10" />

          <div className="inline-flex rounded-xl bg-slate-800 border border-slate-700 p-1">
            <button
              onClick={() => setActiveTab('experience')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'experience'
                  ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              {t.experience.experienceTab}
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'education'
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              {t.experience.educationTab}
            </button>
          </div>
        </div>

        {activeTab === 'experience' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {t.experience.jobs.map((job, idx) => {
              const isCurrent = job.period.includes('Present') || job.period.includes('الحاضر');
              return (
              <div
                key={idx}
                className="relative p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-purple-500/40 transition-all duration-300 group"
              >
                {isCurrent && (
                  <div className="absolute top-6 end-6 w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                )}

                <div className="flex flex-wrap items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold text-lg leading-tight">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <span className="flex items-center gap-1.5 text-slate-400 text-sm">
                        <Building2 className="w-3.5 h-3.5 text-purple-400" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-500 text-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {job.period}
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 mt-4 ms-16">
                  {job.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-slate-400 text-sm leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              );
            })}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute start-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500 rounded-full" />

              <div className="space-y-8 ps-16">
                {t.experience.education.map((edu, idx) => {
                  const dotColors = ['bg-blue-400', 'bg-cyan-400', 'bg-teal-400', 'bg-emerald-400'];
                  const borderColors = ['border-blue-500/30', 'border-cyan-500/30', 'border-teal-500/30', 'border-emerald-500/30'];
                  const bgColors = ['bg-blue-500/10', 'bg-cyan-500/10', 'bg-teal-500/10', 'bg-emerald-500/10'];
                  const iconColors = ['text-blue-400', 'text-cyan-400', 'text-teal-400', 'text-emerald-400'];

                  return (
                    <div key={idx} className="relative">
                      <div className={`absolute -start-[2.6rem] w-4 h-4 rounded-full ${dotColors[idx % dotColors.length]} border-4 border-slate-900 shadow-lg`} />

                      <div className={`p-6 rounded-2xl bg-slate-800/50 border ${borderColors[idx % borderColors.length]} hover:border-opacity-60 transition-all duration-200`}>
                        <div className="flex flex-wrap items-start gap-4">
                          <div className={`w-11 h-11 rounded-xl ${bgColors[idx % bgColors.length]} border ${borderColors[idx % borderColors.length]} flex items-center justify-center flex-shrink-0`}>
                            <GraduationCap className={`w-5 h-5 ${iconColors[idx % iconColors.length]}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-white font-bold text-base leading-tight">{edu.degree}</h3>
                            <p className={`${iconColors[idx % iconColors.length]} font-semibold text-sm mt-0.5`}>{edu.field}</p>
                            <div className="flex flex-wrap items-center gap-3 mt-2">
                              <span className="flex items-center gap-1.5 text-slate-400 text-sm">
                                <Building2 className="w-3.5 h-3.5" />
                                {edu.institution}
                              </span>
                              <span className="flex items-center gap-1.5 text-slate-500 text-sm">
                                <Calendar className="w-3.5 h-3.5" />
                                {edu.period}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
