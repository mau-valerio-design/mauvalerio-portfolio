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
const temis = bySlug('temis');
const dingdoor = bySlug('dingdoor');
const playBusiness = bySlug('play-business');

/* Asymmetric 2-column grid: each row pairs a wide card with a narrow one,
   and the proportions flip between rows to keep the section dynamic. */
const CARDS: (WorkCard & { wide: boolean; tall: boolean })[] = [
  {
    slug: diagnostikare.slug,
    name: diagnostikare.name,
    tagline: diagnostikare.tagline,
    tags: ['Telemedicine', diagnostikare.role, diagnostikare.location],
    img: '/portfolio/Diagnostikare/Thumbnail.png',
    imgAlt: 'Diagnostikare telemedicine platform overview',
    wide: true,
    tall: true,
  },
  {
    slug: temis.slug,
    name: temis.name,
    tagline: temis.tagline,
    tags: ['Legaltech AI', temis.role, temis.location],
    img: '/portfolio/Temis/Homepage.png',
    imgAlt: 'Temis homepage — the entry point into the notary’s AI workspace',
    wide: false,
    tall: true,
  },
  {
    slug: dingdoor.slug,
    name: dingdoor.name,
    tagline: dingdoor.tagline,
    tags: ['Home Services', dingdoor.role, dingdoor.location],
    img: '/home/card-dingdoor.png',
    imgAlt: 'Dingdoor native app on a red iPhone',
    wide: false,
    tall: false,
  },
  {
    slug: playBusiness.slug,
    name: playBusiness.name,
    tagline: playBusiness.tagline,
    tags: ['Fintech', playBusiness.role, playBusiness.location],
    img: '/portfolio/Play_Business/Mobile_Snapshot.png',
    imgAlt: 'Play Business mobile snapshot — responsive design for investors',
    wide: true,
    tall: false,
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
    <section id="work" className="bg-[#EFEDEA] py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <h2 className="mb-10 text-[36px] font-bold leading-tight">Selected work</h2>
        </Reveal>

        {/* Asymmetric grid — wide/narrow pairs that flip proportions per row */}
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
          {CARDS.map((card, i) => (
            <Reveal
              key={card.name}
              delay={100 + i * 120}
              className={`flex flex-col ${card.wide ? 'md:col-span-7' : 'md:col-span-5'}`}
            >
              <Link
                to={`/work/${card.slug}`}
                className="group flex flex-1 flex-col bg-white"
              >
                <div className="p-8 pb-0 md:p-10 md:pb-0">
                  <CardTitle card={card} />
                  <Tags tags={card.tags} />
                </div>
                <div
                  className={`flex flex-1 items-center justify-center p-8 md:p-10 ${
                    card.tall ? 'min-h-[300px] md:min-h-[380px]' : 'min-h-[260px] md:min-h-[300px]'
                  }`}
                >
                  <img
                    src={card.img}
                    alt={card.imgAlt}
                    loading="lazy"
                    className={`w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                      card.tall ? 'max-h-[320px] md:max-h-[360px]' : 'max-h-[240px] md:max-h-[260px]'
                    }`}
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
