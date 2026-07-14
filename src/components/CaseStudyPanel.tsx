import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { CaseStudy } from "@/lib/case-studies";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CaseStudyPanel({
  study,
  onClose,
}: {
  study: CaseStudy | null;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % study.gallery.length);
      if (e.key === "ArrowLeft")
        setIdx((i) => (i - 1 + study.gallery.length) % study.gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-0 z-[95] flex bg-navy-deep/70 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.aside
            key={study.id}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.85, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-3xl flex-col overflow-y-auto bg-cream"
          >
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-6 top-6 z-20 rounded-full border border-gold/40 bg-cream/90 p-2 text-navy-deep backdrop-blur transition-colors hover:bg-gold hover:text-navy-deep"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Carousel */}
            <div className="relative h-[58vh] w-full overflow-hidden bg-navy-deep">
              <AnimatePresence mode="wait">
                <motion.img
                  key={study.gallery[idx]}
                  src={study.gallery[idx]}
                  alt={`${study.title} — image ${idx + 1}`}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-6 flex items-center justify-between px-6">
                <button
                  onClick={() =>
                    setIdx((i) => (i - 1 + study.gallery.length) % study.gallery.length)
                  }
                  aria-label="Previous"
                  className="rounded-full border border-cream/40 bg-navy-deep/40 p-3 text-cream backdrop-blur transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-2">
                  {study.gallery.map((_src: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => setIdx(i)}
                      aria-label={`Image ${i + 1}`}
                      className={`h-px transition-all duration-500 ${
                        i === idx ? "w-10 bg-gold" : "w-5 bg-cream/40"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setIdx((i) => (i + 1) % study.gallery.length)}
                  aria-label="Next"
                  className="rounded-full border border-cream/40 bg-navy-deep/40 p-3 text-cream backdrop-blur transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Details */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
              }}
              className="px-10 py-14 md:px-14"
            >
              <Stagger>
                <p className="text-[10px] uppercase tracking-[0.5em] text-gold">
                  {study.number} — {study.category}
                </p>
              </Stagger>
              <Stagger>
                <h2 className="mt-6 font-display text-5xl font-light leading-[1.05] text-navy-deep md:text-6xl">
                  {study.title.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="italic">
                    {study.title.split(" ").slice(-1)}
                  </span>
                </h2>
              </Stagger>
              <Stagger>
                <div className="mt-8 h-px w-16 bg-gold" />
              </Stagger>
              <Stagger>
                <p className="mt-8 font-serif text-xl italic leading-relaxed text-navy-deep/85">
                  {study.narrative}
                </p>
              </Stagger>

              <Stagger>
                <dl className="mt-12 grid grid-cols-2 gap-y-8 gap-x-10 border-t border-navy-deep/10 pt-10">
                  {study.details.map((d: { label: string; value: string }) => (
                    <div key={d.label}>
                      <dt className="text-[9px] uppercase tracking-[0.4em] text-navy-deep/50">
                        {d.label}
                      </dt>
                      <dd className="mt-3 font-serif text-lg text-navy-deep">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </Stagger>

              <Stagger>
                <div className="mt-14">
                  <p className="text-[9px] uppercase tracking-[0.4em] text-gold">
                    Materials Palette
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {study.materials.map((m: string) => (
                      <span
                        key={m}
                        className="border border-navy-deep/15 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-navy-deep/75"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </Stagger>
            </motion.div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Stagger({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}
