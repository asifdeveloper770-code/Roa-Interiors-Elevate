import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTransition, Reveal } from "@/components/PageTransition";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Design Services — Roa Interiors" },
      { name: "description", content: "Full-service interior design, kitchen and bath remodels, and concept consultations from Roa Interiors." },
      { property: "og:title", content: "Design Services — Roa Interiors" },
      { property: "og:description", content: "Full-service design, remodels, and consultations." },
    ],
  }),
  component: Services,
});

const services = [
  {
    title: "Full-Service Design",
    price: "From $28,000",
    duration: "6–14 months",
    body: "Complete interiors from empty rooms to move-in day. Concept, sourcing, custom furniture, art curation, styling, and hand-off. Best for whole homes and gut renovations.",
    includes: ["Concept & floor plans", "Custom furniture design", "Art & object curation", "Site management", "Final install & styling"],
  },
  {
    title: "Kitchen & Bath Remodels",
    price: "From $18,000",
    duration: "4–8 months",
    body: "Cabinetry, stone, tile, plumbing, lighting, and hardware — designed and specified end-to-end. We partner with your GC or bring one of ours.",
    includes: ["Cabinet & millwork design", "Material & finish specs", "Lighting & plumbing plans", "GC coordination", "Punch list & final review"],
  },
  {
    title: "Concept Consultations",
    price: "$1,850",
    duration: "One session",
    body: "A single working session for homeowners who want a clear, considered direction. You leave with a mood board, palette, and a written path forward.",
    includes: ["2-hour on-site visit", "Custom mood board", "Palette & material notes", "Furniture direction", "Written follow-up"],
  },
];

const process = [
  ["01", "Discovery", "A relaxed conversation about how you live and what you love."],
  ["02", "Concept", "Mood boards, palettes, and a floor plan you can actually feel."],
  ["03", "Design", "Every finish, fixture, and object specified and priced."],
  ["04", "Build", "We manage the build with your GC — you stay in the loop, not the weeds."],
  ["05", "Install", "The one-day reveal. Champagne encouraged."],
];

function Services() {
  const [open, setOpen] = useState(0);

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">What we do</p>
          <h1 className="mt-4 max-w-4xl font-display text-6xl leading-tight text-navy-deep md:text-7xl">
            Three ways to work <span className="italic text-gradient-gold">together.</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto mt-20 max-w-5xl px-6 lg:px-10">
        <div className="divide-y divide-border rounded-3xl border border-border bg-card shadow-soft">
          {services.map((s, i) => (
            <div key={s.title}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 px-8 py-8 text-left transition-colors hover:bg-sand/40"
              >
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gold">{s.duration}</p>
                  <h3 className="mt-2 font-display text-3xl text-navy-deep md:text-4xl">{s.title}</h3>
                </div>
                <div className="hidden font-serif text-2xl italic text-navy-deep md:block">{s.price}</div>
                <div className="rounded-full border border-gold p-2 text-navy-deep">
                  {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 px-8 pb-10 md:grid-cols-2">
                      <p className="font-serif text-lg leading-relaxed text-navy-deep/85">{s.body}</p>
                      <ul className="space-y-2 text-sm text-navy-deep/80">
                        {s.includes.map((x) => (
                          <li key={x} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-gold" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Roadmap</p>
          <h2 className="mt-4 font-display text-5xl text-navy-deep">How a project unfolds</h2>
        </Reveal>
        <div className="mt-16 grid gap-8 md:grid-cols-5">
          {process.map(([n, h, p], i) => (
            <Reveal key={n} delay={i * 0.08}>
              <div className="relative rounded-2xl border border-border bg-card p-6 hover-lift">
                <div className="font-display text-4xl text-gradient-gold">{n}</div>
                <h4 className="mt-4 font-display text-xl text-navy-deep">{h}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-5xl px-6 text-center lg:px-10">
        <Reveal>
          <h2 className="font-display text-5xl text-navy-deep">Ready to begin?</h2>
          <p className="mt-4 text-lg text-muted-foreground">Book an introductory consult — we'll send a proposal within a week.</p>
          <Link to="/contact" className="mt-8 inline-flex rounded-full bg-navy-deep px-8 py-4 text-xs uppercase tracking-[0.22em] text-cream hover:bg-navy">
            Start your project
          </Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}
