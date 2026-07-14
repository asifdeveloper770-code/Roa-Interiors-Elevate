import { AnimatePresence, motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
      transition={{ duration: 0.85, ease: EASE }}
      className="pt-28"
    >
      {children}
    </motion.main>
  );
}

/**
 * Wrap the router Outlet. Provides a subtle gold curtain sweep plus a
 * scoped AnimatePresence keyed by pathname so page mounts/unmounts blend.
 */
export function RouteTransitions({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <div key={pathname} className="contents">
          {children}
        </div>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={pathname + "-curtain"}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] origin-top bg-gradient-to-b from-navy-deep via-navy-deep to-navy-deep/95"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{ transformOrigin: "top" }}
        >
          <motion.div
            className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
          />
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
