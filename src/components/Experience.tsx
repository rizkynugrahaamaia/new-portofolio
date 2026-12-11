import { experiences } from '../data';
import SectionTitle from './SectionTitle';

const Experience = () => (
  <section id="experience" className="py-20 md:py-28">
    <div className="container mx-auto px-6">
      <SectionTitle eyebrow="Experience" title="Where I’ve worked" />

      <ol className="relative border-l-2 border-slate-200 md:ml-4">
        {experiences.map((e, i) => (
          <li key={e.company + e.period} className="relative mb-10 pl-8 last:mb-0">
            <span
              className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-slate-50 ${
                i === 0 ? 'bg-indigo-600' : 'bg-slate-400'
              }`}
            />
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                {e.role} <span className="font-normal text-slate-500">· {e.company}</span>
              </h3>
              <p className="text-sm font-medium text-slate-500 md:text-right">{e.period}</p>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {e.type} · {e.location}
            </p>
            {e.points && (
              <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-slate-600">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
