type Props = { eyebrow: string; title: string; subtitle?: string };

const SectionTitle = ({ eyebrow, title, subtitle }: Props) => (
  <div className="mb-12 max-w-2xl">
    <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">{eyebrow}</p>
    <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
    {subtitle && <p className="mt-4 text-lg leading-relaxed text-slate-600">{subtitle}</p>}
  </div>
);

export default SectionTitle;
