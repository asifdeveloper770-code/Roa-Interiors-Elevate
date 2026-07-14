import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const leftLinks = [
  { to: "/portfolio", label: "Portfolio" },
  { to: "/services", label: "Services" },
  { to: "/journal", label: "Journal" },
] as const;

const rightLinks = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const allLinks = [{ to: "/", label: "Home" }, ...leftLinks, ...rightLinks] as const;

export function SiteHeader() {
  const { scrollY } = useScroll();
  const padY = useTransform(scrollY, [0, 140], [26, 12]);
  const bgOpacity = useTransform(scrollY, [0, 120], [0, 1]);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <motion.header
      style={{ paddingTop: padY, paddingBottom: padY }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Frosted layer — fades in on scroll */}
      <motion.div
        aria-hidden
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 -z-10 border-b border-gold/20 bg-cream/70 backdrop-blur-xl backdrop-saturate-150"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-6 px-6 lg:px-12">
        {/* Left nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {leftLinks.map((l) => (
            <NavLink key={l.to} to={l.to} label={l.label} pathname={pathname} />
          ))}
        </nav>

        {/* Center wordmark lockup */}
        <Link
          to="/"
          aria-label="Roa Interiors — Home"
          className="flex flex-col items-center leading-none"
        >
          <span className="font-serif text-3xl font-light uppercase tracking-[0.28em] text-navy-deep md:text-[32px]">
            Roa
          </span>
          <span className="mx-auto my-1 block h-px w-8 bg-gradient-gold" />
          <span className="text-[9px] font-medium uppercase tracking-[0.55em] text-gold">
            Interiors
          </span>
        </Link>

        {/* Right nav */}
        <nav className="hidden items-center justify-end gap-10 md:flex">
          {rightLinks.map((l) => (
            <NavLink key={l.to} to={l.to} label={l.label} pathname={pathname} />
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="col-start-3 justify-self-end text-navy-deep md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-6 mt-4 flex flex-col gap-1 rounded-2xl border border-gold/30 bg-cream/95 p-4 backdrop-blur md:hidden"
        >
          {allLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-navy-deep hover:bg-sand/60"
            >
              {l.label}
            </Link>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}

function NavLink({
  to,
  label,
  pathname,
}: {
  to: string;
  label: string;
  pathname: string;
}) {
  const active = pathname === to || (to !== "/" && pathname.startsWith(to));
  return (
    <Link
      to={to}
      className="group relative text-[10px] font-medium uppercase tracking-[0.4em] text-navy-deep/75 transition-colors hover:text-gold"
    >
      {label}
      <span
        className={`absolute -bottom-2 left-1/2 h-px -translate-x-1/2 bg-gold transition-all duration-500 ease-out ${
          active ? "w-6" : "w-0 group-hover:w-6"
        }`}
      />
    </Link>
  );
}
