import Nav from '../components/Nav';
import Footer from '../components/Footer';
import DissolveText from '../components/DissolveText';
import GradientMesh from '../components/GradientMesh';
import SelectedWork from '../components/SelectedWork';
import { experience, contact } from '../data/projects';

const BIO =
  'I believe great product design is invisible — it solves real problems for real users without announcing itself. Ten years leading design in LatAm and the US taught me that craft only matters when it moves a metric.';

export default function Home() {
  return (
    <div>
      <Nav />

      {/* Hero — animated gradient mesh, statement dissolves into place on load */}
      <section className="relative flex min-h-[75svh] flex-col justify-center py-32 text-paper">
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
      <section id="about" className="container-page py-20 md:py-28">
        <p className="mb-12 text-[36px] font-bold leading-tight">Experience</p>
        <ol className="max-w-3xl space-y-10">
          {experience.map((e) => (
            <li key={e.company + e.role} className="grid gap-4 md:grid-cols-[160px_1fr] md:gap-12">
              <p className="pt-1 font-display text-sm font-normal uppercase tracking-[0.08em] text-stone">
                {e.period}
              </p>
              <div className="border-b border-line pb-8">
                <h3 className="mb-1 font-display text-xl font-normal leading-tight">
                  {e.company} <span className="text-stone">— {e.role}</span>
                </h3>
                <p className="mb-3 text-sm text-stone">{e.place}</p>
                <p className="text-sm leading-relaxed text-stone">{e.note}</p>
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
