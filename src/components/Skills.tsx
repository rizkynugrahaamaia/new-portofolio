import { skillGroups } from '../data';
import SectionTitle from './SectionTitle';

const Skills = () => (
  <section id="skills" className="py-20 md:py-28">
    <div className="container mx-auto px-6">
      <SectionTitle eyebrow="Skills" title="Tools I work with" />
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
