import { LayoutDashboard, Rocket, Server } from 'lucide-react';
import SectionTitle from './SectionTitle';

const services = [
  {
    icon: LayoutDashboard,
    title: 'Frontend & UI',
    text: 'Responsive, accessible interfaces in React, Next.js and TanStack Start, built from a design or a rough idea.',
  },
  {
    icon: Server,
    title: 'Backend & data',
    text: 'APIs, auth, databases and integrations with PocketBase, Supabase and Node.js, including notifications and reports.',
  },
  {
    icon: Rocket,
    title: 'Launch & support',
    text: 'Deployment to a VPS or Vercel, domain and SSL setup, handover and training so your team can run it.',
  },
];

const About = () => (
  <section id="about" className="bg-white py-20 md:py-28">
    <div className="container mx-auto px-6">
      <div className="grid gap-12 lg:grid-cols-2">
        <SectionTitle eyebrow="About" title="Building useful software since 2019" />
        <div className="space-y-5 text-lg leading-relaxed text-slate-600">
          <p>
            I’m a full stack web developer based in Makassar with more than seven years of experience across
            enterprise teams, tech companies and independent clients. I started as a back end developer, spent
            several years focused on frontend at Xsis and Pijar, and now build complete products from database to
            interface.
          </p>
          <p>
            I like turning manual processes into simple tools: a church’s band schedule, a terminal’s gate
            transactions, a parking operator’s tariffs. I care about clear UI, reliable data and shipping on time.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {services.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-600 text-white">
              <Icon size={22} />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
