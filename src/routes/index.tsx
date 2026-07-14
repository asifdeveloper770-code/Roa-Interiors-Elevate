import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Quote } from "lucide-react";
import { PageTransition, Reveal } from "@/components/PageTransition";
import { CaseStudyPanel } from "@/components/CaseStudyPanel";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";
import hero from "@/assets/hero-living.jpg";
import living2 from "@/assets/proj-living2.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Roa Interiors — The Art of Quiet Luxury" },
      { name: "description", content: "A San Francisco atelier crafting warm, modern residences. Full-service interior design by Roa Interiors." },
      { property: "og:title", content: "Roa Interiors — The Art of Quiet Luxury" },
      { property: "og:description", content: "A San Francisco atelier crafting warm, modern residences." },
    ],
  }),
  component: Home,
});

const testimonials = [
  {
    quote: "Monica transformed our Victorian into something modern and unmistakably ours. Every room feels considered — and joyful.",
    author: "Elena & Marcus P.",
    role: "Pacific Heights Residence",
  },
  {
    quote: "The most thoughtful, warm, and delightful designer we've ever worked with. Our home finally sounds like us.",
    author: "Julia R.",
    role: "Marin Full Home",
  },
  {
    quote: "Roa turned our kitchen into the heart of the house. Ten years later it still feels new.",
    author: "The Hollands",
    role: "Noe Valley Remodel",
  },
];

const featured = caseStudies;

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.18]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const [t, setT] = useState(0);
  const [active, setActive] = useState<CaseStudy | null>(null);
  const openStudy = (s: CaseStudy) => setActive(s);

  return (
    <PageTransition>
      {/* ============ HERO ============ */}
      <section
        ref={heroRef}
        className="relative -mt-28 flex h-[100svh] min-h-[720px] items-center justify-center overflow-hidden"
      >
        <motion.img
          src={hero}
          alt="Roa Interiors — a warm, modern San Francisco living room bathed in golden light"
          style={{ y, scale }}
          className="absolute inset-0 h-full w-full object-cover brightness-[0.82]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/50 via-navy-deep/25 to-navy-deep/55" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(15,27,61,0.55)_100%)]" />

        <motion.div
          style={{ y: heroTextY }}
          className="relative z-10 flex flex-col items-center px-6 text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 block text-[11px] font-medium uppercase tracking-[0.8em] text-gold"
          >
            San Francisco Atelier
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl font-display text-6xl font-light leading-[0.95] text-cream md:text-8xl lg:text-[7rem]"
          >
            <span className="italic">The art of</span>
            <br />
            <span className="tracking-tight">quiet luxury.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 1.2, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="mt-16 h-24 w-px bg-gradient-to-b from-gold via-gold/50 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-8"
          >
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-4 border-b border-gold pb-2 text-[10px] font-medium uppercase tracking-[0.4em] text-cream transition-colors hover:text-gold"
            >
              View Portfolio
              <ArrowRight className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="text-[10px] uppercase tracking-[0.4em] text-cream/70 transition-colors hover:text-cream"
            >
              Begin a project
            </Link>
          </motion.div>
        </motion.div>

        <div className="absolute inset-x-0 bottom-8 z-10 flex items-center justify-between px-8 text-[9px] uppercase tracking-[0.4em] text-cream/60 md:px-14">
          <span>Est. MMXI</span>
          <span className="hidden md:block">Vol. I — Residences of the Bay</span>
          <span>Scroll ↓</span>
        </div>
      </section>

      {/* ============ PHILOSOPHY ============ */}
      <section className="relative bg-cream py-32 md:py-40">
        <div className="mx-auto grid max-w-7xl grid-cols-12 items-center gap-8 px-6 md:px-12">
          <Reveal className="col-span-12 space-y-10 lg:col-span-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.5em] text-gold">
              Our Philosophy
            </p>
            <h2 className="font-display text-5xl font-light leading-[1.05] text-navy-deep md:text-6xl">
              Curating spaces
              <br />
              that <span className="italic">resonate.</span>
            </h2>
            <div className="h-px w-20 bg-gold" />
            <p className="max-w-md font-serif text-2xl italic leading-relaxed text-navy-deep/85">
              We believe in the power of restraint. Each project is a bespoke narrative,
              balancing architectural precision with the warmth of intentional living.
            </p>
            <div className="pt-2">
              <Link to="/about" className="group inline-flex items-center gap-6">
                <span className="text-[10px] uppercase tracking-[0.4em] text-navy-deep">
                  Read our story
                </span>
                <span className="block h-px w-12 bg-navy-deep/20 transition-all duration-700 group-hover:w-24 group-hover:bg-gold" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="col-span-12 lg:col-span-7">
            <div className="relative flex justify-end">
              <div className="absolute -left-6 top-1/2 hidden h-96 w-72 -translate-y-1/2 border border-gold/30 xl:block" />
              <div className="relative z-10 w-full lg:w-[88%]">
                <img
                  src={living2}
                  alt="Detail of a curated interior — brass, marble and linen"
                  className="aspect-[4/5] w-full object-cover shadow-luxe"
                />
                <div className="absolute -bottom-6 -right-6 flex flex-col items-end gap-1 bg-cream px-4 py-3">
                  <span className="text-[9px] uppercase tracking-[0.4em] text-gold">Case No. 04</span>
                  <span className="font-serif text-lg italic text-navy-deep">Fillmore Townhouse</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Marquee-style stat row */}
        <div className="mx-auto mt-32 max-w-7xl border-y border-gold/20 px-6 py-10 md:px-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              ["120+", "Homes Designed"],
              ["MMXI", "Founded"],
              ["09", "Publications"],
              ["25", "Craft Partners"],
            ].map(([n, l]) => (
              <div key={l} className="text-center md:text-left">
                <div className="font-display text-4xl font-light text-navy-deep md:text-5xl">{n}</div>
                <div className="mt-2 text-[9px] uppercase tracking-[0.35em] text-navy-deep/50">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SELECTED WORKS (Navy) ============ */}
      <section className="bg-navy-deep py-32 md:py-40">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <Reveal>
            <div className="mb-20 flex flex-col items-baseline justify-between gap-4 border-b border-cream/10 pb-10 md:flex-row">
              <div>
                <h3 className="font-display text-5xl font-light tracking-tight text-cream md:text-6xl">
                  Selected <span className="italic">Works</span>
                </h3>
                <p className="mt-3 max-w-md font-serif text-lg italic text-cream/60">
                  "Design is the silent ambassador of your brand of living."
                </p>
              </div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-gold">
                Volume I &mdash; IV
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-12 gap-8 lg:gap-16">
            {/* Large feature */}
            <Reveal className="col-span-12 lg:col-span-8">
              <FeatureTile project={featured[0]} onOpen={openStudy} />
            </Reveal>

            {/* Side excerpt */}
            <Reveal delay={0.15} className="col-span-12 flex flex-col justify-end lg:col-span-4 lg:pb-6">
              <div className="border-l border-gold/40 pl-8 md:pl-10">
                <p className="text-[9px] uppercase tracking-[0.4em] text-gold">Featured Residence</p>
                <h4 className="mt-4 font-display text-3xl font-light italic text-cream">
                  {featured[1].title}
                </h4>
                <p className="mt-6 font-serif text-lg leading-relaxed text-cream/60">
                  A masterclass in textural depth — blending 1920s architectural bones with the
                  hushed silhouettes of contemporary Bay Area living.
                </p>
                <button
                  onClick={() => openStudy(featured[1])}
                  className="mt-10 inline-block border-b border-gold/40 pb-1 text-[10px] uppercase tracking-[0.4em] text-gold transition-colors hover:border-gold"
                >
                  View Case Study
                </button>
              </div>
            </Reveal>

            {/* Two small tiles */}
            {featured.slice(2).map((p) => (
              <Reveal
                key={p.id}
                delay={0.05}
                className="col-span-12 md:col-span-6 lg:col-span-6"
              >
                <FeatureTile project={p} onOpen={openStudy} />
              </Reveal>
            ))}
          </div>

          <div className="mt-20 flex justify-center">
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-4 border border-gold/50 px-8 py-4 text-[10px] uppercase tracking-[0.4em] text-cream transition-all duration-500 hover:bg-gold hover:text-navy-deep"
            >
              The full portfolio
              <ArrowRight className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="mx-auto max-w-5xl px-6 py-32 lg:px-10">
        <Reveal>
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.5em] text-gold">
            In Their Words
          </p>
          <h2 className="mt-6 text-center font-display text-5xl font-light text-navy-deep">
            Kind <span className="italic">words.</span>
          </h2>
        </Reveal>
        <div className="relative mt-16">
          <motion.div
            key={t}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <Quote className="mx-auto h-8 w-8 text-gold" />
            <p className="mt-8 font-serif text-3xl italic leading-relaxed text-navy-deep md:text-4xl">
              "{testimonials[t].quote}"
            </p>
            <div className="mt-10 h-px w-16 bg-gold mx-auto" />
            <div className="mt-6 text-[10px] uppercase tracking-[0.4em] text-navy-deep">
              {testimonials[t].author}
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {testimonials[t].role}
            </div>
          </motion.div>
          <div className="mt-12 flex justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setT(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-px transition-all duration-500 ${
                  i === t ? "w-12 bg-gold" : "w-6 bg-navy-deep/20"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="mx-auto max-w-7xl px-6 pb-32 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-sm bg-gradient-navy p-14 text-center md:p-24">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
            <div className="pointer-events-none absolute -left-24 -bottom-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
            <p className="text-[10px] uppercase tracking-[0.5em] text-gold">
              Now Accepting · 2026
            </p>
            <h2 className="mt-8 font-display text-5xl font-light text-cream md:text-6xl lg:text-7xl">
              Design a home you'll
              <br />
              <span className="italic">love coming back to.</span>
            </h2>
            <div className="mx-auto mt-8 h-px w-16 bg-gold" />
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-4 border border-gold px-10 py-5 text-[10px] font-medium uppercase tracking-[0.4em] text-cream transition-all duration-500 hover:bg-gold hover:text-navy-deep"
            >
              Begin your project <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </Reveal>
      </section>

      <CaseStudyPanel study={active} onClose={() => setActive(null)} />
    </PageTransition>
  );
}

function FeatureTile({
  project,
  onOpen,
}: {
  project: CaseStudy;
  onOpen: (s: CaseStudy) => void;
}) {
  return (
    <button
      onClick={() => onOpen(project)}
      data-cursor="hover"
      className="group relative block w-full overflow-hidden text-left"
    >
      <div className="relative aspect-video overflow-hidden">
        <motion.img
          src={project.gallery[0]}
          alt={project.title}
          className="h-full w-full object-cover"
          initial={{ scale: 1.02 }}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-navy-deep/0 transition-colors duration-700 group-hover:bg-navy-deep/25" />
        <span className="absolute right-6 top-6 font-serif text-3xl italic text-cream/90">
          {project.number}
        </span>
        <span className="pointer-events-none absolute bottom-6 left-6 inline-flex items-center gap-3 border-b border-gold/70 pb-1 text-[9px] uppercase tracking-[0.4em] text-cream opacity-0 transition-all duration-700 group-hover:opacity-100">
          Open case study <ArrowRight className="h-3 w-3" />
        </span>
      </div>
      <div className="mt-6 flex items-baseline justify-between border-b border-cream/10 pb-4">
        <div>
          <p className="text-[9px] uppercase tracking-[0.4em] text-gold">{project.category.split(" — ")[0]}</p>
          <h5 className="mt-2 font-display text-2xl font-light text-cream">{project.title}</h5>
        </div>
        <span className="text-[9px] uppercase tracking-[0.4em] text-cream/40">
          {project.category.split(" — ")[1] ?? ""}
        </span>
      </div>
    </button>
  );
}
