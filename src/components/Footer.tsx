import { profile } from '../data';

const Footer = () => (
  <footer className="border-t border-slate-200 bg-white py-8">
    <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-6 text-sm text-slate-500 md:flex-row">
      <p>
        &copy; {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
      <nav className="flex gap-6">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">LinkedIn</a>
        <a href={`mailto:${profile.email}`} className="hover:text-slate-900">Email</a>
      </nav>
    </div>
  </footer>
);

export default Footer;
