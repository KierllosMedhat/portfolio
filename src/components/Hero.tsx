import { Github, Linkedin, Mail, MapPin, ChevronDown, Download } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Hero() {
  const { t, isRTL } = useLanguage();

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_rgba(59,130,246,0.15)_0%,_transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,_rgba(20,184,166,0.12)_0%,_transparent_50%)]" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-purple-600/5 blur-3xl" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
          <div className={`flex-1 text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {t.hero.available}
            </div>

            <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-4 ${isRTL ? 'font-sans' : ''}`}>
              {t.hero.greeting}{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                {t.hero.firstName}
              </span>
            </h1>
            <h2 className={`text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent ${isRTL ? 'font-sans' : ''}`}>
              {t.hero.lastName}
            </h2>

            <p className="text-lg text-slate-300 max-w-xl mb-2 font-semibold">
              {t.hero.role}
            </p>
            <p className="text-slate-500 mb-8 max-w-lg">
              {t.hero.bio}
            </p>

            <div className={`flex items-center gap-2 text-slate-500 text-sm mb-8 justify-center ${isRTL ? 'lg:justify-end' : 'lg:justify-start'}`}>
              <MapPin className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>{t.hero.location}</span>
            </div>

            <div className={`flex flex-wrap gap-4 justify-center ${isRTL ? 'lg:justify-end' : 'lg:justify-start'}`}>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-xl hover:from-blue-400 hover:to-cyan-400 transition-all duration-200 shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5"
              >
                {t.hero.viewWork}
              </a>
              <a
                href="/Kyrillos_Medhat_CV.pdf"
                download="Kyrillos_Medhat_CV.pdf"
                className="px-8 py-3 border-2 border-cyan-600/50 text-cyan-400 font-bold rounded-xl hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                {t.hero.downloadCV}
              </a>
              <a
                href="mailto:kierllosmedhat@outlook.com"
                className="px-8 py-3 border-2 border-slate-700 text-slate-300 font-bold rounded-xl hover:border-blue-500 hover:text-blue-400 transition-all duration-200 hover:-translate-y-0.5"
              >
                {t.hero.contactMe}
              </a>
            </div>

            <div className={`flex items-center gap-4 mt-10 justify-center ${isRTL ? 'lg:justify-end' : 'lg:justify-start'}`}>
              <a
                href="https://github.com/KierllosMedhat"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-700 transition-all duration-200 hover:-translate-y-1"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/kierllos-medhat/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-200 hover:-translate-y-1"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:kierllosmedhat@outlook.com"
                className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-200 hover:-translate-y-1"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-blue-500/30 via-cyan-500/20 to-teal-500/30 blur-2xl animate-pulse" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-slate-700 shadow-2xl shadow-blue-500/20">
                <img
                  src="https://avatars.githubusercontent.com/u/84090228?v=4"
                  alt="Kyrillos Medhat"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-green-400 border-4 border-slate-950 shadow-lg" />

              <div className={`absolute -bottom-4 ${isRTL ? '-right-6' : '-left-6'} bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 shadow-xl`}>
                <p className="text-xs text-slate-500">{t.hero.statExperienceLabel}</p>
                <p className="text-white font-bold">{t.hero.statExperience}</p>
              </div>
              <div className={`absolute -top-4 ${isRTL ? '-left-8' : '-right-8'} bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 shadow-xl`}>
                <p className="text-xs text-slate-500">{t.hero.statReposLabel}</p>
                <p className="text-white font-bold">{t.hero.statRepos}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-slate-300 transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}
