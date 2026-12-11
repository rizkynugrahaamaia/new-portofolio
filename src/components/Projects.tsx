import { ArrowUpRight, Github, QrCode } from 'lucide-react';
import { featuredProjects, moreProjects, type Project } from '../data';
import SectionTitle from './SectionTitle';

const Links = ({ p }: { p: Project }) => (
  <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
    {p.live && (
      <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800">
        Live site <ArrowUpRight size={16} />
      </a>
    )}
    {p.source && (
      <a href={p.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900">
        <Github size={16} /> Source
      </a>
    )}
    {p.context && <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">{p.context}</span>}
  </div>
);

const Stack = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => (
      <li key={t} className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
        {t}
      </li>
    ))}
  </ul>
);

const Cover = ({ p }: { p: Project }) =>
  p.image ? (
    <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
  ) : (
    <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-slate-900 p-8 text-white">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-indigo-500/30 blur-3xl" />
      <QrCode size={72} className="relative mb-6 text-indigo-300" strokeWidth={1.5} />
      <p className="relative text-sm font-semibold uppercase tracking-widest text-indigo-300">Scan · Confirm · Release</p>
      <p className="relative mt-2 text-2xl font-bold">{p.title}</p>
    </div>
  );

const Projects = () => (
  <section id="projects" className="bg-white py-20 md:py-28">
    <div className="container mx-auto px-6">
      <SectionTitle
        eyebrow="Recent work"
        title="Products I’ve built"
        subtitle="A selection of systems and websites, from internal operations tools to public sites used by communities and businesses."
      />

      <div className="space-y-10">
        {featuredProjects.map((p, i) => (
          <article
            key={p.title}
            className="grid overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 lg:grid-cols-2"
          >
            <div className={`aspect-[16/10] border-slate-200 lg:aspect-auto lg:min-h-[360px] ${i % 2 ? 'lg:order-2 lg:border-l' : 'lg:border-r'}`}>
              <Cover p={p} />
            </div>
            <div className="flex flex-col justify-center gap-5 p-8 md:p-10">
              <div>
                <p className="text-sm font-medium text-slate-500">{p.tagline}</p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">{p.title}</h3>
              </div>
              <p className="leading-relaxed text-slate-600">{p.description}</p>
              <Stack items={p.stack} />
              <Links p={p} />
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-20 text-xl font-bold text-slate-900">More projects</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {moreProjects.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="aspect-[16/10] overflow-hidden border-b border-slate-200">
              <Cover p={p} />
            </div>
            <div className="flex flex-1 flex-col gap-4 p-6">
              <div>
                <h4 className="text-lg font-semibold text-slate-900">{p.title}</h4>
                <p className="text-sm text-slate-500">{p.tagline}</p>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
              <Stack items={p.stack} />
              <Links p={p} />
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <a
          href="https://github.com/rizkynugrahaamaia?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-800"
        >
          <Github size={18} /> See all repositories on GitHub
        </a>
      </div>
    </div>
  </section>
);

export default Projects;
