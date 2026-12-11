import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { profile } from '../data';

const channels = [
  { icon: MessageCircle, label: 'WhatsApp', value: profile.phoneDisplay, href: profile.whatsapp, external: true },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: Linkedin, label: 'LinkedIn', value: 'in/rizkyna2703', href: profile.linkedin, external: true },
  { icon: Github, label: 'GitHub', value: 'rizkynugrahaamaia', href: profile.github, external: true },
];

const Contact = () => (
  <section id="contact" className="bg-white py-20 md:py-28">
    <div className="container mx-auto px-6">
      <div className="overflow-hidden rounded-3xl bg-slate-900 px-8 py-12 text-white md:px-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">Contact</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Have a project in mind?</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-300">
              Tell me what you need to build. I usually reply within a day, and WhatsApp is the fastest way to reach me.
            </p>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-600"
            >
              <MessageCircle size={20} /> Start a chat on WhatsApp
            </a>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-400">{label}</span>
                    <span className="block break-all font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
