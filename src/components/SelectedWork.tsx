import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

/* Card copy + mockup art for the work grid. Tags read: industry · role · location. */
const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

interface WorkCard {
  slug?: string;
  name: string;
  tagline: string;
  tags: string[];
  img: string;
  imgAlt: string;
}

const diagnostikare = bySlug('diagnostikare');
const dingdoor = bySlug('dingdoor');
const playBusiness = bySlug('play-business');

const FEATURED: WorkCard = {
  slug: diagnostikare.slug,
  name: diagnostikare.name,
  tagline: diagnostikare.tagline,
  tags: ['Telemedicine', diagnostikare.role, diagnostikare.location],
  img: '/portfolio/Diagnostikare/Homescreen.png',
  imgAlt: 'Diagnostikare homescreen — welcome and quick access to care options',
};

const ROW: WorkCard[] = [
  {
    name: 'Temis',
    tagline: 'An AI platform automating notarial processes for notary offices in Mexico.',
    tags: ['Legaltech AI', 'Co-Founder & Head of Product', 'Mexico City, MX'],
    img: '/home/card-temis.png',
    imgAlt: 'Temis legal AI agent on desktop and mobile',
  },
  {
    slug: dingdoor.slug,
    name: dingdoor.name,
    tagline: dingdoor.tagline,
    tags: ['Home Services', dingdoor.role, dingdoor.location],
    img: '/home/card-dingdoor.png',
    imgAlt: 'Dingdoor native app on a red iPhone',
  },
  {
    slug: playBusiness.slug,
    name: playBusiness.name,
    tagline: playBusiness.tagline,
    tags: ['Fintech', playBusiness.role, playBusiness.location],
    img: '/portfolio/Play_Business/Mobile_Snapshot.png',
    imgAlt: 'Play Business mobile snapshot — responsive design for investors',
  },
];

/* Wraps children and fades/lifts them in the first time they enter the viewport. */
function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

function Tags({ tags, className = '' }: { tags: string[]; className?: string }) {
  return (
    <ul className={`mt-4 flex flex-wrap content-start gap-2 ${className}`}>
      {tags.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line px-3 py-1 font-inter text-xs text-stone"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function CardTitle({ card }: { card: WorkCard }) {
  return (
    <>
      <h3 className="text-xl font-bold leading-tight md:text-2xl">{card.name}</h3>
      <p className="mt-3 max-w-sm font-inter text-[15px] leading-relaxed text-stone">
        {card.tagline}
      </p>
    </>
  );
}

export default function SelectedWork() {
  return (
    <section id="work" className="bg-[#EFEDEA] py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <h2 className="mb-10 text-[36px] font-bold leading-tight">Selected work</h2>
        </Reveal>

        {/* Featured — Diagnostikare, full width: copy left, laptop right */}
        <Reveal delay={100}>
          <Link
            to={`/work/${FEATURED.slug}`}
            className="group grid gap-8 bg-white p-6 md:grid-cols-[1fr_1.5fr] md:items-center md:gap-10 md:p-11"
          >
            <div>
              <CardTitle card={FEATURED} />
            </div>
            <div className="flex items-center justify-center">
              <img
                src={FEATURED.img}
                alt={FEATURED.imgAlt}
                loading="lazy"
                className="max-h-[292px] w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </Link>
          <Tags tags={FEATURED.tags} />
        </Reveal>

        {/* Row of three — Temis, Dingdoor, Play Business */}
        <div className="mt-10 grid gap-x-2.5 gap-y-10 md:grid-cols-3">
          {ROW.map((card, i) => {
            const inner = (
              <>
                <div className="p-8 pb-0">
                  <CardTitle card={card} />
                </div>
                <div className="flex min-h-[300px] flex-1 items-center justify-center p-8 md:min-h-[340px]">
                  <img
                    src={card.img}
                    alt={card.imgAlt}
                    loading="lazy"
                    className="max-h-[280px] w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </>
            );
            return (
              <Reveal key={card.name} delay={150 + i * 120} className="flex flex-col">
                {card.slug ? (
                  <Link to={`/work/${card.slug}`} className="group flex flex-1 flex-col bg-white">
                    {inner}
                  </Link>
                ) : (
                  <div className="group flex flex-1 flex-col bg-white">{inner}</div>
                )}
                <Tags tags={card.tags} className="md:min-h-[100px]" />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
