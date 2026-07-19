import { contact } from '../data/projects';
import logo from '../assets/logo.svg';

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="container-page py-20 md:py-28">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-paper/50">Contact</p>
        <img src={logo} alt="Mauricio Valerio" className="mt-4 h-[64px] brightness-0 invert" />
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-paper/70">
          <a href={`mailto:${contact.email}`} className="hover:text-marker">
            {contact.email}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-marker">
            LinkedIn ↗
          </a>
          <a href={contact.cv} download className="hover:text-marker">
            Download CV (PDF) ↓
          </a>
          <a href={`tel:${contact.phone}`} className="hover:text-marker">
            {contact.phone}
          </a>
          <span>Mexico City · open to relocation & remote</span>
        </div>
        <p className="mt-16 font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-paper/40">
          © {new Date().getFullYear()} Mauricio Valerio — designed & built by me
        </p>
      </div>
    </footer>
  );
}
