import { useState } from 'react';
import { contact } from '../data/projects';

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#about' },
  { label: 'Contact', href: `mailto:${contact.email}` },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex h-6 w-6 flex-col items-center justify-center gap-1.5 md:hidden"
        aria-label="Menu"
      >
        <span
          className={`h-0.5 w-5 bg-paper transition-all duration-300 ${
            open ? 'translate-y-2 rotate-45' : ''
          }`}
        />
        <span
          className={`h-0.5 w-5 bg-paper transition-all duration-300 ${
            open ? 'opacity-0' : ''
          }`}
        />
        <span
          className={`h-0.5 w-5 bg-paper transition-all duration-300 ${
            open ? '-translate-y-2 -rotate-45' : ''
          }`}
        />
      </button>

      {/* Mobile menu overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile menu drawer */}
      <div
        className={`fixed right-0 top-0 z-50 w-64 bg-paper text-ink transition-transform duration-300 md:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ height: '100svh' }}
      >
        <div className="flex h-full flex-col items-start justify-start gap-8 px-6 py-8">
          <button
            onClick={() => setOpen(false)}
            className="ml-auto"
            aria-label="Close menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <nav className="flex flex-col gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg font-medium hover:text-stone"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
