import { createFileRoute } from "@tanstack/react-router";
import { PageTransition, Reveal } from "@/components/PageTransition";
import founder from "@/assets/founder.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Monica Cardinale — Roa Interiors" },
      { name: "description", content: "Meet Monica Cardinale, founder of Roa Interiors — a residential design studio built on warmth, joy, and quiet luxury." },
      { property: "og:title", content: "About Monica Cardinale — Roa Interiors" },
      { property: "og:description", content: "The story behind Roa Interiors and its founder, Monica Cardinale." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Our Story</p>
          <h1 className="mt-4 max-w-4xl font-display text-6xl leading-tight text-navy-deep md:text-7xl">
            A studio built on <span className="italic text-gradient-gold">warmth,</span> restraint, and joy.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-5">
            <div className="relative overflow-hidden rounded-3xl shadow-luxe" data-cursor="hover">
              <img src={founder} alt="Monica Cardinale, founder of Roa Interiors" className="aspect-[3/4] w-full object-cover" />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/40" />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-6 md:col-start-7">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Founder</p>
            <h2 className="mt-4 font-display text-5xl text-navy-deep">Monica Cardinale</h2>
            <div className="mt-8 space-y-6 font-serif text-xl leading-relaxed text-navy-deep/85">
              <p>
                Monica founded Roa Interiors in 2011 after a decade shaping hospitality
                interiors in New York and Milan. She brought back an obsession — that
                a home should feel less like a magazine spread and more like a favorite
                restaurant on a Tuesday night: composed, generous, quietly luxurious.
              </p>
              <p>
                Her work has been featured in <em>Architectural Digest</em>,
                <em> Rue</em>, and <em>Domino</em>, and she teaches a studio each spring
                at CCA on residential composition.
              </p>
              <p>
                Outside the studio, she's usually cooking for eight, hunting flea markets
                in Sonoma, or convincing her daughters that brass is, in fact, a neutral.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="grid gap-10 rounded-3xl bg-gradient-navy p-12 text-cream md:grid-cols-3 md:p-16">
            {[
              ["Warmth first", "Design should feel like a welcome, not a statement."],
              ["Made to last", "Materials that patina beautifully — brass, wool, oak, stone."],
              ["Truly livable", "Rooms sized for real life: dogs, dinners, deadlines, joy."],
            ].map(([h, p]) => (
              <div key={h}>
                <h3 className="font-display text-3xl text-gradient-gold">{h}</h3>
                <p className="mt-4 text-cream/80">{p}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
