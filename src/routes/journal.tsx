import { createFileRoute } from "@tanstack/react-router";
import { PageTransition, Reveal } from "@/components/PageTransition";
import { ArrowUpRight } from "lucide-react";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Roa Interiors" },
      { name: "description", content: "Notes on design, sourcing, and life inside a residential studio — from the team at Roa Interiors." },
      { property: "og:title", content: "Journal — Roa Interiors" },
      { property: "og:description", content: "Notes on design and sourcing from Roa Interiors." },
    ],
  }),
  component: Journal,
});

const posts = [
  { img: b1, cat: "Materials", title: "The case for warm brass in every room", excerpt: "Ten years in, brass hasn't budged. Here's why we keep specifying it — and how we mix finishes without losing warmth.", read: "6 min read", date: "Feb 12, 2026" },
  { img: b2, cat: "Entryways", title: "Designing the ten square feet that matter most", excerpt: "An entryway is a promise. A quiet study in how the first ten seconds of a home set the tone for everything after.", read: "4 min read", date: "Jan 28, 2026" },
  { img: b3, cat: "Studies", title: "Home offices worth actually working in", excerpt: "Deep blue built-ins, honest desks, and the case against the ergonomic chair. Our current thinking on studies.", read: "5 min read", date: "Jan 09, 2026" },
];

function Journal() {
  const [featured, ...rest] = posts;
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Journal</p>
          <h1 className="mt-4 max-w-4xl font-display text-6xl leading-tight text-navy-deep md:text-7xl">
            Field notes on <span className="italic text-gradient-gold">living beautifully.</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <a
            href="#"
            data-cursor="hover"
            className="group grid gap-10 rounded-3xl border border-border bg-card p-6 shadow-soft md:grid-cols-2 md:p-10"
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                src={featured.img}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.22em] text-gold">Featured · {featured.cat}</p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-navy-deep md:text-5xl">{featured.title}</h2>
              <p className="mt-6 font-serif text-lg leading-relaxed text-navy-deep/85">{featured.excerpt}</p>
              <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <span>{featured.date} · {featured.read}</span>
                <span className="inline-flex items-center gap-2 text-navy-deep">
                  Read <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </a>
        </Reveal>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-6 pb-16 lg:px-10">
        <div className="grid gap-8 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <a href="#" data-cursor="hover" className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover-lift">
                <div className="overflow-hidden">
                  <img src={p.img} alt={p.title} loading="lazy" className="h-72 w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]" />
                </div>
                <div className="p-8">
                  <p className="text-xs uppercase tracking-[0.22em] text-gold">{p.cat}</p>
                  <h3 className="mt-3 font-display text-3xl leading-tight text-navy-deep">{p.title}</h3>
                  <p className="mt-4 text-muted-foreground">{p.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    <span>{p.date}</span>
                    <span>{p.read}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
