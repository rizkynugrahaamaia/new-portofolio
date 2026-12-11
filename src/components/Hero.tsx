import { ArrowRight, FileDown, Github, Linkedin, MapPin, MessageCircle } from 'lucide-react';
import { profile } from '../data';

const stats = [
  { value: '7+', label: 'years building for the web' },
  { value: '5', label: 'companies' },
  { value: '7', label: 'featured projects' },
];

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_70%_0%,rgba(79,70,229,0.12),transparent)]" />
      <div className="container mx-auto px-6">
        <div className="flex flex-col-reverse items-center gap-12 md:flex-row">
          <div className="md:w-3/5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Available for freelance projects
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-indigo-600 md:text-2xl">{profile.role}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              I build web products end to end, from clean, responsive interfaces to the APIs and databases behind them:
              schedulers, dashboards, booking and company sites that real people use every day.
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin size={16} /> {profile.location} · Remote, on-site or freelance
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800"
              >
                View my work <ArrowRight size={18} />
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition-colors hover:border-slate-400"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>

            <div className="mt-6 flex items-center gap-5 text-sm text-slate-500">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-slate-900">
                <Github size={18} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-slate-900">
                <Linkedin size={18} /> LinkedIn
              </a>
              <a href={profile.cv} className="inline-flex items-center gap-1.5 hover:text-slate-900">
                <FileDown size={18} /> Resume
              </a>
            </div>
          </div>

          <div className="flex justify-center md:w-2/5">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-indigo-500/25 to-emerald-400/20 blur-xl" />
              <img
                src={profile.photo}
                alt={profile.name}
                className="relative h-64 w-64 rounded-[2rem] border-4 border-white object-cover shadow-xl md:h-80 md:w-80"
              />
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8 md:max-w-2xl">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-3xl font-bold text-slate-900 md:text-4xl">{s.value}</dt>
              <dd className="mt-1 text-sm text-slate-500">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
