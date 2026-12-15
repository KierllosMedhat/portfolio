import { Github, ExternalLink, Code, Star } from 'lucide-react';
import { projects, projectCategories } from '../data/projects';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const colorMap: Record<string, { bg: string; border: string; badge: string; text: string; dot: string }> = {
  blue: {
    bg: 'from-blue-500/10 to-transparent',
    border: 'border-blue-500/30 hover:border-blue-400/60',
    badge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    text: 'text-blue-400',
    dot: 'bg-blue-400',
  },
  green: {
    bg: 'from-green-500/10 to-transparent',
    border: 'border-green-500/30 hover:border-green-400/60',
    badge: 'bg-green-500/15 text-green-300 border-green-500/30',
    text: 'text-green-400',
    dot: 'bg-green-400',
  },
  red: {
    bg: 'from-red-500/10 to-transparent',
    border: 'border-red-500/30 hover:border-red-400/60',
    badge: 'bg-red-500/15 text-red-300 border-red-500/30',
    text: 'text-red-400',
    dot: 'bg-red-400',
  },
  yellow: {
    bg: 'from-yellow-500/10 to-transparent',
    border: 'border-yellow-500/30 hover:border-yellow-400/60',
    badge: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
    text: 'text-yellow-400',
    dot: 'bg-yellow-400',
  },
  purple: {
    bg: 'from-purple-500/10 to-transparent',
    border: 'border-purple-500/30 hover:border-purple-400/60',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    text: 'text-purple-400',
    dot: 'bg-purple-400',
  },
};

export default function Projects() {
  const [filter, setFilter] = useState<string>('All');
  const { t, language } = useLanguage();

  const filterColors: Record<string, string> = {
    All: 'bg-blue-500 text-white border-blue-500',
    'Live Demos': 'bg-emerald-500 text-slate-950 border-emerald-500',
    'Python / Full-Stack': 'bg-cyan-500 text-slate-950 border-cyan-500',
    'C# / .NET': 'bg-green-500 text-white border-green-500',
    Angular: 'bg-red-500 text-white border-red-500',
    Java: 'bg-yellow-500 text-slate-900 border-yellow-500',
    Web: 'bg-purple-500 text-white border-purple-500',
  };

  const inactiveFilterColors: Record<string, string> = {
    All: 'text-blue-400 border-blue-500/30 hover:bg-blue-500/10',
    'Live Demos': 'text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10',
    'Python / Full-Stack': 'text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/10',
    'C# / .NET': 'text-green-400 border-green-500/30 hover:bg-green-500/10',
    Angular: 'text-red-400 border-red-500/30 hover:bg-red-500/10',
    Java: 'text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/10',
    Web: 'text-purple-400 border-purple-500/30 hover:bg-purple-500/10',
  };

  const filteredProjects = (
    filter === 'All'
      ? projects
      : filter === 'Live Demos'
        ? projects.filter((p) => Boolean(p.liveUrl))
        : projects.filter((p) => p.category === filter)
  )
    .slice()
    .sort((a, b) => Number(Boolean(b.liveUrl)) - Number(Boolean(a.liveUrl)));

  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-green-400 font-semibold text-sm uppercase tracking-widest mb-3">{t.projects.sectionLabel}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {t.projects.title}{' '}
            {t.projects.titleHighlight && (
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                {t.projects.titleHighlight}
              </span>
            )}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mx-auto mb-8" />

          <div className="flex flex-wrap justify-center gap-3">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                  filter === cat
                    ? filterColors[cat] || 'bg-blue-500 text-white border-blue-500'
                    : `bg-transparent border ${inactiveFilterColors[cat] || 'text-slate-400 border-slate-700 hover:bg-slate-800'}`
                }`}
              >
                {t.projects.filters[cat as keyof typeof t.projects.filters] || cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const colors = colorMap[project.color] || colorMap.blue;
            const title = language === 'ar' ? project.nameAr : project.name;
            const description = language === 'ar' ? project.descriptionAr : project.description;
            const hasLiveDemo = Boolean(project.liveUrl);

            return (
              <div
                key={project.id}
                className={`group relative flex flex-col rounded-2xl bg-gradient-to-b ${colors.bg} bg-slate-800/50 border ${
                  hasLiveDemo
                    ? 'border-emerald-400/50 hover:border-emerald-300/80 ring-1 ring-emerald-500/20 shadow-lg shadow-emerald-500/10'
                    : colors.border
                } overflow-hidden hover:-translate-y-2 transition-all duration-300`}
              >
                {hasLiveDemo && (
                  <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500" />
                )}

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-700 flex items-center justify-center flex-shrink-0">
                        <Code className={`w-5 h-5 ${colors.text}`} />
                      </div>
                      {hasLiveDemo && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          {t.projects.liveBadge}
                        </span>
                      )}
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {t.projects.featuredBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300 hover:text-white hover:bg-emerald-500/30 transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg bg-slate-900/80 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
                        title="GitHub Repo"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-white/90 transition-colors">
                    {title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                    {description}
                  </p>

                  <div className="mt-auto">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border mb-4 ${colors.badge}`}>
                      <span>{project.language}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-slate-900/60 border border-slate-700 text-slate-400 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {project.liveUrl && (
                  <div className="px-6 pb-5 mt-auto">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-center text-sm font-bold bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-400/40 text-emerald-200 hover:from-emerald-500/30 hover:to-cyan-500/30 hover:text-white transition-all duration-200"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {t.projects.liveDemoBtn}
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/KierllosMedhat?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border-2 border-slate-700 text-slate-300 font-semibold hover:border-green-500 hover:text-green-400 transition-all duration-200"
          >
            <Github className="w-4 h-4" />
            {t.projects.viewAllBtn}
          </a>
        </div>
      </div>
    </section>
  );
}
