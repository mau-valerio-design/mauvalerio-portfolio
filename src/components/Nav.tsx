import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { contact } from '../data/projects';
import logo from '../assets/logo.svg';
import MobileMenu from './MobileMenu';

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#about' },
  { label: 'Contact', href: `mailto:${contact.email}` },
];

export default function Nav({ inverted = false }: { inverted?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  // On light pages (inverted) the bar behaves as if scrolled: dark logo & links
  const dark = scrolled || inverted;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center">
      <div
        className={`relative flex items-center transition-all duration-[650ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled ? 'mt-4 w-[calc(100%_-_2.5rem)] max-w-[600px]' : 'mt-5 w-full max-w-[1200px]'
        }`}
      >
        {/* Light liquid-glass pill — fades in as the bar contracts on scroll */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 -z-10 rounded-full bg-white/85 shadow-[0_1px_16px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-opacity duration-[650ms] ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <nav
          className={`flex h-14 w-full items-center rounded-full transition-[padding] duration-[650ms] ${
            scrolled ? 'px-6' : 'px-5 md:px-10'
          }`}
        >
          <Link to="/" className="shrink-0">
            <img
              src={logo}
              alt="Mauricio Valerio"
              className={`h-[25.6px] transition-colors duration-500 ${
                dark ? 'brightness-0' : 'brightness-100 invert'
              }`}
            />
          </Link>

          {/* Desktop links — always right-aligned */}
          <div className="ml-auto hidden items-center gap-5 md:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`text-[17px] font-normal transition-colors duration-500 ${
                  dark ? 'text-ink hover:text-[#5e5e5e]' : 'text-white hover:text-white'
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <div className={`ml-auto transition-colors duration-500 md:hidden ${dark ? 'text-ink' : 'text-paper'}`}>
            <MobileMenu />
          </div>
        </nav>
      </div>
    </header>
  );
}
