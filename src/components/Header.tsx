import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-slate-200 bg-white/90 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2 font-semibold tracking-tight text-slate-900">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-900 text-sm font-bold text-white">RA</span>
          <span className="hidden sm:inline">Rizky Nugraha Amaia</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a key={l.name} href={l.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">
              {l.name}
            </a>
          ))}
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Hire me
          </a>
        </nav>

        <button className="text-slate-700 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container mx-auto flex flex-col px-6 py-3">
            {navLinks.map((l) => (
              <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="py-3 font-medium text-slate-700">
                {l.name}
              </a>
            ))}
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="my-3 rounded-lg bg-indigo-600 px-4 py-3 text-center font-semibold text-white"
            >
              Hire me on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
