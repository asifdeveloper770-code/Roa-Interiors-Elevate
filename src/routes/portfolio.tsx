import { createFileRoute } from "@tanstack/react-router";
import { PageTransition, Reveal } from "@/components/PageTransition";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import kitchen from "@/assets/proj-kitchen.jpg";
import bedroom from "@/assets/proj-bedroom.jpg";
import living2 from "@/assets/proj-living2.jpg";
import bath from "@/assets/proj-bath.jpg";
import nook from "@/assets/proj-nook.jpg";
import dining from "@/assets/proj-dining.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Roa Interiors" },
      { name: "description", content: "Selected residential interior design work by Roa Interiors: living rooms, kitchens, bedrooms, and baths." },
      { property: "og:title", content: "Portfolio — Roa Interiors" },
      { property: "og:description", content: "Selected residential interior design projects." },
    ],
  }),
  component: Portfolio,
});

type Project = {
  id: string;
  title: string;
  location: string;
  category: "Living" | "Kitchens" | "Bedrooms" | "Baths";
  img: string;
  span: string;
  desc: string;
};

const projects: Project[] = [
  { id: "1", title: "Presidio Kitchen", location: "San Francisco", category: "Kitchens", img: kitchen, span: "md:col-span-2 md:row-span-2", desc: "A navy-and-brass kitchen anchored by a hand-veined marble island — the family's new nightly gathering point." },
  { id: "2", title: "Nob Hill Master", location: "San Francisco", category: "Bedrooms", img: bedroom, span: "md:col-span-1", desc: "Deep indigo tufted headboard, cream linens, and a pair of custom brass sconces." },
  { id: "3", title: "Fillmore Townhouse", location: "San Francisco", category: "Living", img: living2, span: "md:col-span-1", desc: "A moody, cocooning living room built around a soft cream sectional and gold-framed art." },
  { id: "4", title: "Mill Valley Retreat", location: "Marin", category: "Baths", img: bath, span: "md:col-span-1 md:row-span-2", desc: "A spa bath in cream marble and brushed brass — no clutter, all calm." },
  { id: "5", title: "Sea Cliff Library", location: "San Francisco", category: "Living", img: nook, span: "md:col-span-1", desc: "A reading corner in inky blue built-ins with a cream leather chair and a warm wool rug." },
  { id: "6", title: "Sonoma Dining", location: "Sonoma", category: "Living", img: dining, span: "md:col-span-2", desc: "A dining room where dinner runs late — live-edge walnut, cream chairs, brass chandelier." },
];

const filters = ["All", "Living", "Kitchens", "Bedrooms", "Baths"] as const;

function Portfolio() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const list = useMemo(() => (f === "All" ? projects : projects.filter((p) => p.category === f)), [f]);

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Portfolio</p>
          <h1 className="mt-4 font-display text-6xl leading-tight text-navy-deep md:text-7xl">
            Rooms we've had the joy <span className="italic text-gradient-gold">of designing.</span>
          </h1>
        </Reveal>

        <div className="mt-14 flex flex-wrap gap-3">
          {filters.map((x) => (
            <button
              key={x}
              onClick={() => setF(x)}
              className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.18em] transition-all duration-500 ${
                f === x
                  ? "border-transparent bg-navy-deep text-cream"
                  : "border-border text-navy-deep hover:border-gold"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl px-6 lg:px-10">
        <motion.div layout className="grid auto-rows-[220px] gap-5 md:grid-cols-3">
          <AnimatePresence>
            {list.map((p) => (
              <motion.button
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActive(p)}
                data-cursor="hover"
                className={`group relative overflow-hidden rounded-2xl shadow-soft ${p.span}`}
              >
                <motion.img
                  src={p.img}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-left opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                    {p.category} — {p.location}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-cream">{p.title}</h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex bg-navy-deep/80 backdrop-blur-sm"
            onClick={() => setActive(null)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-cream"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-6 top-6 z-10 rounded-full bg-cream/80 p-2 text-navy-deep backdrop-blur"
              >
                <X className="h-5 w-5" />
              </button>
              <img src={active.img} alt={active.title} className="h-[52vh] w-full object-cover" />
              <div className="p-10">
                <p className="text-xs uppercase tracking-[0.24em] text-gold">
                  {active.category} — {active.location}
                </p>
                <h2 className="mt-3 font-display text-4xl text-navy-deep">{active.title}</h2>
                <p className="mt-6 font-serif text-lg leading-relaxed text-navy-deep/85">{active.desc}</p>
                <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 text-sm">
                  <div>
                    <dt className="uppercase tracking-[0.16em] text-muted-foreground">Scope</dt>
                    <dd className="mt-1 text-navy-deep">Full-service design</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.16em] text-muted-foreground">Completed</dt>
                    <dd className="mt-1 text-navy-deep">2024</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.16em] text-muted-foreground">Photography</dt>
                    <dd className="mt-1 text-navy-deep">Aubrie Pick</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.16em] text-muted-foreground">Featured</dt>
                    <dd className="mt-1 text-navy-deep">Rue Magazine</dd>
                  </div>
                </dl>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
