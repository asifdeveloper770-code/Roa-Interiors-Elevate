import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-32 bg-gradient-navy text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4 lg:px-10">
        <div className="md:col-span-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl">Roa</span>
            <span className="text-gradient-gold font-display text-3xl italic">Interiors</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/70">
            A residential design studio crafting warm, modern, joyful homes across
            California and beyond. Led by Monica Cardinale.
          </p>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.18em] text-gold">Studio</h4>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/journal">Journal</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.18em] text-gold">Visit</h4>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>2410 Fillmore Street</li>
            <li>San Francisco, CA</li>
            <li>hello@roainteriors.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs uppercase tracking-[0.2em] text-cream/50">
        © {new Date().getFullYear()} Roa Interiors — Crafted with intention
      </div>
    </footer>
  );
}
