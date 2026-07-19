import { Fragment, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Maximize2, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { projects, type Screen } from '../data/projects';

/* Every card shares the exact same footprint; images scale down to fit inside. */
const CARD_SIZE = 'h-[42svh] w-[min(85vw,42svh)] md:h-[52svh] md:w-[52svh]';

/* Horizontal reel: the active card renders at full opacity, the rest sit at 30%.
   Clicking a card activates it, centers it and swaps the caption below with a dissolve. */
function Gallery({ screens }: { screens: Screen[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [fullscreenIdx, setFullscreenIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');

  useEffect(() => {
    setZoomed(false);
  }, [fullscreenIdx]);

  const activate = (i: number) => {
    setActive(i);
    const track = trackRef.current;
    if (!track) return;
    const el = track.children[i] as HTMLElement | undefined;
    if (el)
      // Align the active card's left edge with the page column (= track padding)
      track.scrollTo({
        left: el.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft),
        behavior: 'smooth',
      });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (fullscreenIdx === null) return;
      if (e.key === 'Escape') {
        if (zoomed) setZoomed(false);
        else setFullscreenIdx(null);
      }
      if (e.key === 'ArrowLeft' && fullscreenIdx > 0) setFullscreenIdx(fullscreenIdx - 1);
      if (e.key === 'ArrowRight' && fullscreenIdx < screens.length - 1) setFullscreenIdx(fullscreenIdx + 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullscreenIdx, screens.length, zoomed]);

  const fullscreenModal =
    fullscreenIdx !== null &&
    createPortal(
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
        onClick={() => setFullscreenIdx(null)}
      >
        <div className="relative h-screen w-screen flex items-center justify-center px-4 md:px-8 py-40 md:py-56">
          {/* Close button */}
          <button
            type="button"
            onClick={() => setFullscreenIdx(null)}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-stone/20 md:right-6 md:top-6 animate-in fade-in duration-300"
            aria-label="Close fullscreen"
          >
            <X size={24} />
          </button>

          {/* Image */}
          <div className="max-h-[90vh] max-w-[90vw] overflow-hidden">
            <img
              src={screens[fullscreenIdx].src}
              alt={screens[fullscreenIdx].caption}
              className={`max-h-[90vh] max-w-[90vw] object-contain animate-in fade-in duration-300 transition-transform duration-300 ease-out ${
                zoomed ? 'scale-[2] cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              style={{ transformOrigin: zoomOrigin }}
              onClick={(e) => {
                e.stopPropagation();
                if (!zoomed) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  setZoomOrigin(`${x}% ${y}%`);
                }
                setZoomed((z) => !z);
              }}
            />
          </div>

          {/* Left navigation */}
          {fullscreenIdx > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFullscreenIdx(fullscreenIdx - 1);
              }}
              className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/40 md:left-6 animate-in fade-in duration-300"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Right navigation */}
          {fullscreenIdx < screens.length - 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFullscreenIdx(fullscreenIdx + 1);
              }}
              className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/40 md:right-6 animate-in fade-in duration-300"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Counter */}
          <div className="absolute bottom-4 left-4 font-inter text-sm font-medium text-white/70 md:bottom-6 md:left-6 animate-in fade-in duration-300">
            {String(fullscreenIdx + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')}
          </div>

          {/* Zoom toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomOrigin('50% 50%');
              setZoomed((z) => !z);
            }}
            className="absolute bottom-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/40 md:bottom-6 md:right-6 animate-in fade-in duration-300"
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          >
            {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
          </button>
        </div>
      </div>,
      document.body,
    );

  return (
    <div className="gallery-enter">
      {fullscreenModal}

      <div
        ref={trackRef}
        className="no-scrollbar flex items-center gap-2 overflow-x-auto px-[max(1.25rem,calc((100%-1200px)/2+1.25rem))] md:gap-3 md:px-[max(2.5rem,calc((100%-1200px)/2+2.5rem))]"
      >
        {screens.map((s, i) => (
          <div key={s.src} className="group relative shrink-0">
            <button
              type="button"
              onClick={() => activate(i)}
              aria-label={`Show screen ${i + 1}: ${s.caption}`}
              className={`flex shrink-0 flex-col bg-white p-5 text-left transition-opacity duration-500 md:p-8 ${CARD_SIZE} ${
                i === active ? 'opacity-100' : 'opacity-30 hover:opacity-60'
              }`}
            >
              <p className="shrink-0 text-sm font-semibold leading-none md:text-base">
                {s.caption.split(' — ')[0]}
              </p>
              <span className="flex min-h-0 flex-1 items-center justify-center pt-4 md:pt-6">
                <img
                  src={s.src}
                  alt={s.caption}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  draggable={false}
                  className="max-h-full max-w-full object-contain"
                />
              </span>
            </button>
            {/* Fullscreen expand button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFullscreenIdx(i);
              }}
              aria-label="View fullscreen"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:right-4 md:top-4"
            >
              <Maximize2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Caption — keyed by index so the dissolve re-runs on every change */}
      <div className="container-page mt-8 pb-16 md:pb-20 flex min-h-[3.5rem] items-start justify-between gap-6">
        <p key={active} className="caption-dissolve max-w-xl font-inter text-base font-normal leading-relaxed text-stone">
          {screens[active]?.caption}
        </p>
        <p className="shrink-0 font-inter text-sm font-medium tabular-nums text-stone">
          {String(active + 1).padStart(2, '0')} — {String(screens.length).padStart(2, '0')}
        </p>
      </div>
    </div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (idx === -1) return <Navigate to="/" replace />;
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const gallery = p.gallery ?? p.screens;

  return (
    <div className="relative bg-[#EFEDEA]">
      <Nav inverted />

      {/* Header — project number + name, Cal Sans; supporting copy in Inter */}
      <header className="container-page pb-8 pt-20 md:pb-10 md:pt-24">
        <h1 className="text-[38px] font-bold leading-[1.05] tracking-tight md:text-[58px]">
          {p.name}
        </h1>
        <p className="mt-5 max-w-2xl font-inter text-base leading-relaxed text-stone md:text-lg">
          {p.tagline}
        </p>
      </header>

      {/* Overview — same title style as Home sections */}
      <section className="container-page py-6 md:py-8">
        <h2 className="text-[36px] font-bold leading-tight">Overview</h2>
        <p className="mt-6 max-w-4xl font-inter text-lg leading-relaxed md:text-xl">{p.summary}</p>
      </section>

      {/* Reel */}
      <section className="pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-page">
          <Gallery screens={gallery} />
        </div>
      </section>

      {/* What I did */}
      <section className="container-page border-t border-line py-14 md:py-20">
        <h2 className="text-[36px] font-bold leading-tight">What I did</h2>
        <ul className="mt-8 max-w-3xl space-y-6">
          {p.contribution.map((c, i) => (
            <li key={c} className="flex gap-4">
              <span className="shrink-0 text-[36px] font-bold leading-tight text-line">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="pt-2 font-inter text-[15px] leading-relaxed text-stone">{c}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Metrics — big light numbers, label to the right, divider per row (Somos style) */}
      <section className="container-page border-t border-line py-6 md:py-10">
        <dl className="grid grid-cols-[max-content_1fr] items-center gap-x-8 md:gap-x-14">
          {p.metrics.map((m, i) => (
            <Fragment key={m.label}>
              {i > 0 && <div className="col-span-2 border-t border-line" />}
              <dt className="py-6 font-inter text-[52px] font-light leading-none tracking-tight md:py-8 md:text-[80px]">
                {m.value}
              </dt>
              <dd className="py-6 font-inter text-base leading-snug text-stone md:py-8 md:text-lg">
                {m.label}
              </dd>
            </Fragment>
          ))}
        </dl>
      </section>

      {/* Role · Timeline · Location — closing facts bar */}
      <section className="container-page border-t border-line py-16 md:py-20">
        <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <dt className="font-inter text-sm font-medium uppercase tracking-[0.08em] text-stone">Role</dt>
            <dd className="mt-2 text-2xl font-bold">{p.role}</dd>
          </div>
          <div>
            <dt className="font-inter text-sm font-medium uppercase tracking-[0.08em] text-stone">Timeline</dt>
            <dd className="mt-2 text-2xl font-bold">{p.period}</dd>
          </div>
          <div>
            <dt className="font-inter text-sm font-medium uppercase tracking-[0.08em] text-stone">Location</dt>
            <dd className="mt-2 text-2xl font-bold">{p.location}</dd>
          </div>
        </dl>
      </section>

      {/* Next project */}
      <div className="transition-colors duration-300 hover:bg-gradient-to-r hover:from-[#D4A574] hover:via-[#BF4D70] hover:to-[#8B2E5F]">
        <Link
          to={`/work/${next.slug}`}
          className="group block"
        >
          <div className="container-page border-t border-line flex items-baseline justify-between py-14">
            <div>
              <p className="font-inter text-sm font-medium uppercase tracking-[0.08em] opacity-60 group-hover:text-white/70 transition-colors duration-300">
                Next case study
              </p>
              <p className="mt-2 text-[36px] font-bold leading-tight group-hover:text-white transition-colors duration-300">{next.name}</p>
            </div>
            <span className="text-4xl transition-transform duration-300 group-hover:translate-x-2 group-hover:text-white">
              →
            </span>
          </div>
        </Link>
      </div>

      <Footer />
    </div>
  );
}
