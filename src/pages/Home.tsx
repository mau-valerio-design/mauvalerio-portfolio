import Nav from '../components/Nav';
import Footer from '../components/Footer';
import DissolveText from '../components/DissolveText';
import GradientMesh from '../components/GradientMesh';
import SelectedWork from '../components/SelectedWork';
import { experience, contact } from '../data/projects';

const BIO =
  'I believe great product design is invisible — it solves real problems for real users without announcing itself. Ten years leading products in LatAm and the US taught me that craft only matters when it moves a metric.';

export default function Home() {
  return (
    <div>
      <Nav />

      {/* Hero — animated gradient mesh, statement dissolves into place on load */}
      <section className="relative flex min-h-[75svh] flex-col justify-center py-24 text-paper">
        <GradientMesh />
        <div className="container-page relative">
          <h1 className="mb-8 max-w-5xl font-display font-normal leading-[1.2] text-[25px] md:text-[32px]">
            <DissolveText text={BIO} />
          </h1>
          <a
            href="#work"
            className="inline-block border border-paper px-6 py-3 text-sm font-medium transition-all duration-300 hover:border-marker hover:bg-marker hover:text-ink"
          >
            Selected Work
          </a>
        </div>
      </section>

      {/* Work — Selected Work grid: featured card + row of three, tags outside */}
      <SelectedWork />

      {/* Experience */}
      <section id="about" className="container-page py-16 md:py-20">
        <h2 className="mb-12 text-[36px] font-bold leading-tight">Experience</h2>
        <ol className="max-w-3xl">
          {experience.map((e) => (
            <li
              key={e.company + e.role}
              className="grid gap-4 border-t border-line py-8 md:grid-cols-[190px_1fr] md:gap-12 md:py-10"
            >
              <p className="font-inter text-sm font-medium uppercase tracking-[0.08em] text-stone">
                {e.period}
              </p>
              <div>
                <h3 className="text-2xl font-bold leading-tight">
                  {e.company} <span className="font-normal text-stone">— {e.role}</span>
                </h3>
                <p className="mt-2 font-inter text-sm text-stone">{e.place}</p>
                <p className="mt-4 font-inter text-[15px] leading-relaxed text-stone">{e.note}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <a
            href={contact.cv}
            download
            className="inline-block border border-ink px-6 py-3 text-sm transition-colors hover:bg-ink hover:text-paper"
          >
            Download CV (PDF) ↓
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
