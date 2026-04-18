import { Mail, Linkedin, Github, MapPin, Send, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const contactLinks = [
  { icon: Mail, label: 'Email', value: 'kierllosmedhat@outlook.com', href: 'mailto:kierllosmedhat@outlook.com', bg: 'bg-blue-500/10', border: 'border-blue-500/20 hover:border-blue-400/50', iconColor: 'text-blue-400', hoverBg: 'hover:bg-blue-500/15' },
  { icon: Phone, label: 'Phone', value: '+20 128 999 2383', href: 'tel:+201289992383', bg: 'bg-green-500/10', border: 'border-green-500/20 hover:border-green-400/50', iconColor: 'text-green-400', hoverBg: 'hover:bg-green-500/15' },
  { icon: Linkedin, label: 'LinkedIn', value: 'kierllos-medhat', href: 'https://www.linkedin.com/in/kierllos-medhat/', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20 hover:border-cyan-400/50', iconColor: 'text-cyan-400', hoverBg: 'hover:bg-cyan-500/15' },
  { icon: Github, label: 'GitHub', value: 'KierllosMedhat', href: 'https://github.com/KierllosMedhat', bg: 'bg-slate-500/10', border: 'border-slate-500/20 hover:border-slate-400/50', iconColor: 'text-slate-300', hoverBg: 'hover:bg-slate-500/15' },
];

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-yellow-400 font-semibold text-sm uppercase tracking-widest mb-3">{t.contact.sectionLabel}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {t.contact.title}{' '}
            {t.contact.titleHighlight && (
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                {t.contact.titleHighlight}
              </span>
            )}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">{t.contact.heading}</h3>
            <p className="text-slate-400 leading-relaxed mb-8">{t.contact.desc}</p>

            <div className="flex items-center gap-2 text-slate-400 text-sm mb-10">
              <MapPin className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>{t.contact.locationNote}</span>
            </div>

            <div className="space-y-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-2xl ${link.bg} border ${link.border} ${link.hoverBg} transition-all duration-200 group`}
                >
                  <div className={`w-11 h-11 rounded-xl ${link.bg} border ${link.border} flex items-center justify-center flex-shrink-0`}>
                    <link.icon className={`w-5 h-5 ${link.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-medium">
                      {link.label === 'Phone' ? t.contact.phoneLabel : link.label}
                    </p>
                    <p className="text-white font-semibold text-sm group-hover:text-white/80 transition-colors">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Send className="w-5 h-5 text-yellow-400" />
              {t.contact.formTitle}
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                const subject = (form.elements.namedItem('subject') as HTMLInputElement).value;
                const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
                window.location.href = `mailto:kierllosmedhat@outlook.com?subject=${encodeURIComponent(subject || `Message from ${name}`)}&body=${encodeURIComponent(message)}`;
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">{t.contact.nameLabel}</label>
                <input name="name" type="text" required placeholder={t.contact.namePlaceholder} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/30 transition-colors text-sm" />
              </div>
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">{t.contact.subjectLabel}</label>
                <input name="subject" type="text" placeholder={t.contact.subjectPlaceholder} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/30 transition-colors text-sm" />
              </div>
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">{t.contact.messageLabel}</label>
                <textarea name="message" required rows={5} placeholder={t.contact.messagePlaceholder} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/30 transition-colors text-sm resize-none" />
              </div>
              <button type="submit" className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-slate-900 font-bold rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all duration-200 shadow-lg shadow-yellow-500/20 flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                {t.contact.sendBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
