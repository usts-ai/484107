import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type NavItem = { key: string; label: string };

function LogoMark() {
  return (
    <div className="relative">
      <div className="absolute -inset-1 rounded-2xl bg-[color:var(--nouvibat-sky)]/20 blur-lg" aria-hidden="true" />
      <div className="relative grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur">
        <svg className="h-5 w-5 text-white/90" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 20V9.5L12 4l8 5.5V20"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M9 20v-6h6v6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function MenuIcon(props: { open: boolean }) {
  return (
    <div className="relative h-5 w-6" aria-hidden="true">
      <span
        className={[
          "absolute left-0 top-0 h-0.5 w-6 rounded bg-white/90 transition-transform duration-300",
          props.open ? "translate-y-2 rotate-45" : "",
        ].join(" ")}
      />
      <span
        className={[
          "absolute left-0 top-2 h-0.5 w-6 rounded bg-white/90 transition-opacity duration-300",
          props.open ? "opacity-0" : "opacity-100",
        ].join(" ")}
      />
      <span
        className={[
          "absolute left-0 top-4 h-0.5 w-6 rounded bg-white/90 transition-transform duration-300",
          props.open ? "-translate-y-2 -rotate-45" : "",
        ].join(" ")}
      />
    </div>
  );
}

export function AnimatedHeader(props: {
  brand: string;
  tagline: string;
  navItems: NavItem[];
  onNavigate: (key: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setElevated(y > 12);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const desktopItems = useMemo(() => props.navItems.slice(0, 5), [props.navItems]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          elevated ? "border-b border-white/10 bg-black/35 backdrop-blur-xl" : "bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <button
              onClick={() => props.onNavigate("accueil")}
              className="group flex items-center gap-3 text-left"
              aria-label="Aller à l’accueil"
            >
              <LogoMark />
              <div className="leading-tight">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold tracking-wide text-white">{props.brand}</span>
                  <span className="hidden rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/70 sm:inline-flex">
                    {props.tagline}
                  </span>
                </div>
                <div className="text-[11px] text-white/60">Identité • Site vitrine • SEO local</div>
              </div>
            </button>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
              {desktopItems.map((it) => (
                <motion.button
                  key={it.key}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => props.onNavigate(it.key)}
                  className="relative rounded-xl px-3 py-2 text-sm font-semibold text-white/80 transition-colors hover:text-white"
                >
                  <span className="absolute inset-0 rounded-xl bg-white/0 transition-colors group-hover:bg-white/5" aria-hidden="true" />
                  <span className="relative">{it.label}</span>
                </motion.button>
              ))}
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => props.onNavigate("contact")}
                className="ml-2 inline-flex items-center justify-center rounded-xl bg-[color:var(--nouvibat-sand)] px-4 py-2 text-sm font-semibold text-black shadow-[0_16px_50px_rgba(210,180,140,0.18)]"
              >
                Demander un devis
              </motion.button>
            </nav>

            <div className="md:hidden">
              <button
                onClick={() => setOpen((v) => !v)}
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-white/90 backdrop-blur"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={open}
              >
                <MenuIcon open={open} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/70"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: -18, opacity: 0, filter: "blur(10px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -12, opacity: 0, filter: "blur(10px)" }}
              className="absolute left-4 right-4 top-4 overflow-hidden rounded-2xl border border-white/10 bg-black/55 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <div className="flex items-center gap-3">
                  <LogoMark />
                  <div className="leading-tight">
                    <div className="text-sm font-semibold text-white">{props.brand}</div>
                    <div className="text-[11px] text-white/60">{props.tagline}</div>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80"
                >
                  Fermer
                </button>
              </div>

              <div className="p-3">
                {props.navItems.map((it) => (
                  <button
                    key={it.key}
                    onClick={() => {
                      props.onNavigate(it.key);
                      setOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold text-white/85 hover:bg-white/5"
                  >
                    <span>{it.label}</span>
                    <span className="text-white/40">→</span>
                  </button>
                ))}
              </div>

              <div className="border-t border-white/10 p-4">
                <button
                  onClick={() => {
                    props.onNavigate("contact");
                    setOpen(false);
                  }}
                  className="w-full rounded-xl bg-[color:var(--nouvibat-sand)] px-4 py-3 text-sm font-semibold text-black"
                >
                  Demander un devis
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

