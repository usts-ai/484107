import { MotionConfig, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatedHeader } from "../components/AnimatedHeader";
import { SmoothFooter } from "../components/SmoothFooter";
import { TopProgress } from "../components/TopProgress";

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=80",
  craft: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2400&q=80",
  crew: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=2400&q=80",
  detail: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=80",
} as const;

type NavKey = "accueil" | "prestations" | "identite" | "seo" | "avis" | "contact";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(Boolean(media.matches));
    onChange();
    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

function ScrollHint() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-7 flex items-center justify-center">
      <div className="nouvibat-glow rounded-full bg-white/5 px-4 py-2 backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs text-white/80">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
            <span className="block h-2 w-2 rounded-full bg-[color:var(--nouvibat-sky)]" style={{ animation: "nouvibat-float 1.8s ease-in-out infinite" }} />
          </span>
          <span>Faites défiler pour découvrir</span>
        </div>
      </div>
    </div>
  );
}

function SectionKicker(props: { label: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--nouvibat-sand)]" />
        <span>{props.label}</span>
      </div>
      <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {props.title}
      </h2>
      <p className="mt-3 text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
        {props.subtitle}
      </p>
    </div>
  );
}

function GlassCard(props: { children: ReactNode; className?: string }) {
  return (
    <div
      className={[
        "nouvibat-glow group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-5 backdrop-blur-xl",
        props.className ?? "",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -left-24 -top-24 h-48 w-48 rounded-full bg-[color:var(--nouvibat-sky)]/18 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-[color:var(--nouvibat-sand)]/14 blur-3xl" />
      </div>
      <div className="relative">{props.children}</div>
    </div>
  );
}

function InlineIcon(props: { variant: "bolt" | "drop" | "trowel" | "pin" | "spark" | "shield" }) {
  const common = "h-5 w-5";
  switch (props.variant) {
    case "bolt":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13 2L3 14h8l-1 8 11-14h-8l0-6z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "drop":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2s7 7.2 7 12.2A7 7 0 1 1 5 14.2C5 9.2 12 2 12 2z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "trowel":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 21l6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M10 14l4.5 4.5a2 2 0 0 0 2.8 0l3.2-3.2a2 2 0 0 0 0-2.8L16 8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 8c-3 0-6.5 1.5-8 3l2 3c1.5-1.5 5-3 8-3V8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "pin":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 22s7-4.4 7-12a7 7 0 1 0-14 0c0 7.6 7 12 7 12z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "spark":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2l1.2 6.2L20 10l-6.8 1.8L12 18l-1.2-6.2L4 10l6.8-1.8L12 2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M20.5 14.5l.6 3 2.4.7-2.4.7-.6 3-.6-3-2.4-.7 2.4-.7.6-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "shield":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2l8 4v6c0 6-3.7 9.9-8 10-4.3-.1-8-4-8-10V6l8-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function HomePage() {
  const reduced = usePrefersReducedMotion();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);

  const navItems = useMemo(
    () =>
      [
        { key: "accueil" as const, label: "Accueil" },
        { key: "prestations" as const, label: "Spécialités" },
        { key: "identite" as const, label: "Identité" },
        { key: "seo" as const, label: "SEO local" },
        { key: "avis" as const, label: "Avis" },
        { key: "contact" as const, label: "Devis" },
      ] satisfies Array<{ key: NavKey; label: string }>,
    [],
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollYProgress } = useScroll({ container: undefined });
  const heroParallax = useTransform(scrollYProgress, [0, 0.35], [0, -140]);
  const heroParallaxSpring = useSpring(heroParallax, { stiffness: 140, damping: 28, mass: 0.6 });

  const haloX = useSpring(mouseX, { stiffness: 120, damping: 26, mass: 0.35 });
  const haloY = useSpring(mouseY, { stiffness: 120, damping: 26, mass: 0.35 });

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      mouseX.set(clamp(px, 0, 1));
      mouseY.set(clamp(py, 0, 1));
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY]);

  const scrollTo = (key: NavKey) => {
    const root = pageRef.current;
    if (!root) return;
    const target = root.querySelector<HTMLElement>(`[data-section='${key}']`);
    if (!target) return;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.12 },
    },
  } as const;

  const item = {
    hidden: { opacity: 0, y: 16, filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: [0.2, 0.9, 0.2, 1] } },
  } as const;

  const chips = [
    { left: "Creil", right: "Oise" },
    { left: "Devis rapide", right: "48h" },
    { left: "Artisan", right: "local" },
    { left: "Chantier", right: "propre" },
    { left: "Garantie", right: "sérénité" },
  ];

  const miniStats = [
    { label: "Réactivité", value: "Très élevée", hint: "Réponse sous 24h" },
    { label: "Qualité", value: "Premium", hint: "Finitions nettes" },
    { label: "Confiance", value: "Sereine", hint: "Engagement clair" },
  ];

  const specialties = [
    {
      icon: "bolt" as const,
      title: "Électricité",
      desc: "Mises aux normes, rénovation, éclairage design et tableaux propres, pensés pour durer.",
      bullets: ["Sécurité et conformité", "Éclairage intérieur / extérieur", "Finitions au cordeau"],
      accent: "from-[color:var(--nouvibat-sky)]/30 to-white/5",
    },
    {
      icon: "drop" as const,
      title: "Plomberie",
      desc: "Installation, dépannage, rénovation de salle d’eau, avec une exécution précise et silencieuse.",
      bullets: ["Salle de bain moderne", "Optimisation des réseaux", "Solutions anti-fuite"],
      accent: "from-[color:var(--nouvibat-forest)]/30 to-white/5",
    },
    {
      icon: "trowel" as const,
      title: "Plâtrerie",
      desc: "Cloisons, doublages, faux plafonds: volumes nets, acoustique améliorée, rendu impeccable.",
      bullets: ["Cloisons & plafonds", "Isolation et confort", "Peinture prête"],
      accent: "from-[color:var(--nouvibat-sand)]/25 to-white/5",
    },
  ];

  const reviews = [
    {
      name: "Sophie M.",
      note: "5/5",
      text: "Chantier parfaitement tenu, délais respectés. Le rendu est vraiment soigné.",
    },
    {
      name: "Karim L.",
      note: "5/5",
      text: "Très réactif et pédagogue. On sent le sérieux du métier à chaque étape.",
    },
    {
      name: "Julie R.",
      note: "4,9/5",
      text: "Conseils pertinents, finitions propres, et un suivi clair. Je recommande.",
    },
  ];

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "never"} transition={{ duration: 0.6, ease: [0.22, 0.9, 0.2, 1] }}>
      <div ref={pageRef} className="min-h-screen bg-[#06090d]">
        <TopProgress />

        <AnimatedHeader
          brand="Nouvibat"
          tagline="Bâtiment • Creil"
          navItems={navItems}
          onNavigate={scrollTo}
        />

        <main>
          <section
            ref={heroRef}
            data-section="accueil"
            className="relative isolate overflow-hidden pt-20"
          >
            <div className="absolute inset-0 -z-20">
              <motion.div
                style={{ y: heroParallaxSpring }}
                className="absolute inset-0"
              >
                <img
                  src={IMAGES.hero}
                  alt="Chantier moderne et architecture"
                  className="h-full w-full object-cover opacity-70"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-[#06090d]" />
              </motion.div>
              <div className="absolute inset-0 nouvibat-grid opacity-70" />
              <div className="absolute inset-0 nouvibat-noise" />
            </div>

            <motion.div
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background: "radial-gradient(700px 500px at 50% 35%, rgba(74,144,226,0.22), transparent 65%)",
              }}
            />

            <motion.div
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background: "radial-gradient(520px 360px at 50% 35%, rgba(210,180,140,0.16), transparent 70%)",
              }}
            />

            <motion.div
              className="pointer-events-none absolute -z-10 h-72 w-72 rounded-full blur-3xl"
              style={{
                left: useTransform(haloX, (v) => `${v * 100}%`),
                top: useTransform(haloY, (v) => `${v * 100}%`),
                transform: "translate(-50%, -50%)",
                background: "radial-gradient(circle at center, rgba(74,144,226,0.28), transparent 62%)",
              }}
            />

            <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 lg:px-8 lg:pb-28 lg:pt-16">
              <motion.div variants={container} initial="hidden" animate="show" className="grid gap-10 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <motion.div variants={item} className="inline-flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--nouvibat-sky)]" />
                      <span>Identité & site vitrine premium</span>
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 backdrop-blur">
                      <InlineIcon variant="pin" />
                      <span>Creil et alentours</span>
                    </span>
                  </motion.div>

                  <motion.h1 variants={item} className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Une vitrine qui inspire confiance.
                    <span className="block bg-gradient-to-r from-[color:var(--nouvibat-sand)] via-white to-[color:var(--nouvibat-sky)] bg-clip-text text-transparent">
                      Une présence locale qui convertit.
                    </span>
                  </motion.h1>

                  <motion.p variants={item} className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
                    Nouvibat modernise son image avec une charte graphique solide et un site vitrine conçu pour le SEO local:
                    pages par spécialité, preuves de qualité, et une prise de contact ultra simple.
                  </motion.p>

                  <motion.div variants={item} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => scrollTo("contact")}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[color:var(--nouvibat-sky)] px-5 py-3 text-sm font-semibold text-black shadow-[0_12px_40px_rgba(74,144,226,0.25)]"
                    >
                      <InlineIcon variant="spark" />
                      <span>Demander un devis</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => scrollTo("prestations")}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur"
                    >
                      <InlineIcon variant="shield" />
                      <span>Découvrir nos spécialités</span>
                    </motion.button>
                  </motion.div>

                  <motion.div variants={item} className="mt-8 flex flex-wrap gap-2">
                    {chips.map((c) => (
                      <span
                        key={`${c.left}-${c.right}`}
                        className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70"
                      >
                        <span className="text-white/90">{c.left}</span>
                        <span className="mx-2 text-white/30">•</span>
                        <span>{c.right}</span>
                      </span>
                    ))}
                  </motion.div>
                </div>

                <div className="lg:col-span-5">
                  <motion.div variants={item} className="relative">
                    <GlassCard className="p-0">
                      <div className="relative overflow-hidden rounded-2xl">
                        <img
                          src={IMAGES.craft}
                          alt="Atelier et outils de chantier"
                          className="h-56 w-full object-cover sm:h-64"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-white">Signature visuelle</p>
                              <p className="mt-1 text-xs text-white/70">Logo, cartes de visite, et composants web cohérents.</p>
                            </div>
                            <div className="rounded-xl bg-white/10 px-3 py-2 text-right backdrop-blur">
                              <p className="text-[11px] text-white/60">Impact</p>
                              <p className="text-sm font-semibold text-white">WAOUH</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 p-4">
                        {miniStats.map((s) => (
                          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                            <p className="text-[11px] text-white/60">{s.label}</p>
                            <p className="mt-1 text-xs font-semibold text-white">{s.value}</p>
                            <p className="mt-1 text-[11px] text-white/55">{s.hint}</p>
                          </div>
                        ))}
                      </div>
                    </GlassCard>

                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-6 -right-6 hidden h-28 w-28 rounded-2xl border border-white/10 bg-gradient-to-br from-[color:var(--nouvibat-sand)]/25 to-white/5 backdrop-blur sm:block"
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <ScrollHint />
          </section>

          <section className="relative overflow-hidden border-y border-white/10 bg-black/30">
            <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
              <div className="relative overflow-hidden">
                <div className="nouvibat-marquee">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75 backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--nouvibat-sky)]/90" />
                      <span>Électricité</span>
                      <span className="text-white/30">•</span>
                      <span>Plomberie</span>
                      <span className="text-white/30">•</span>
                      <span>Plâtrerie</span>
                      <span className="text-white/30">•</span>
                      <span>SEO local Creil</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section data-section="prestations" className="relative isolate overflow-hidden py-16 sm:py-20">
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-gradient-to-b from-[#06090d] via-[#070b11] to-[#06090d]" />
              <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[color:var(--nouvibat-sky)]/10 blur-3xl" />
            </div>

            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <SectionKicker
                label="Spécialités"
                title="Trois expertises, un seul niveau d’exigence"
                subtitle="Chaque spécialité a sa page dédiée, optimisée pour le SEO local et pensée pour rassurer: preuves, méthode, et résultats."
              />

              <div className="mt-10 grid gap-5 lg:grid-cols-3">
                {specialties.map((s) => (
                  <motion.div
                    key={s.title}
                    whileHover={{ y: -6 }}
                    className="h-full"
                  >
                    <div className={["h-full rounded-2xl border border-white/10 bg-gradient-to-b p-5 backdrop-blur-xl", s.accent].join(" ")}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="rounded-xl border border-white/10 bg-black/30 p-3 text-white/90">
                          <InlineIcon variant={s.icon} />
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                          Page dédiée
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">{s.desc}</p>

                      <div className="mt-4 grid gap-2">
                        {s.bullets.map((b) => (
                          <div key={b} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80">
                            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--nouvibat-sand)]" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-xs text-white/55">Optimisé pour la recherche locale</span>
                        <span className="text-xs font-semibold text-white/80">Voir le rendu</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section data-section="identite" className="relative isolate overflow-hidden py-16 sm:py-20">
            <div className="absolute inset-0 -z-10">
              <img src={IMAGES.detail} alt="Détails de construction et matières" className="h-full w-full object-cover opacity-30" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#06090d] via-black/70 to-[#06090d]" />
              <div className="absolute inset-0 nouvibat-noise" />
            </div>

            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <SectionKicker
                    label="Identité visuelle"
                    title="Une charte qui se voit et qui se ressent"
                    subtitle="Contraste maîtrisé, accents matière, et une typographie nette: l’image de Nouvibat devient immédiatement mémorisable."
                  />
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <GlassCard>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--nouvibat-sand)]/20 text-[color:var(--nouvibat-sand)]">
                          <InlineIcon variant="spark" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">Logo sur mesure</p>
                          <p className="mt-1 text-xs text-white/65">Lisible, robuste, et déclinable partout.</p>
                        </div>
                      </div>
                    </GlassCard>
                    <GlassCard>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--nouvibat-sky)]/20 text-[color:var(--nouvibat-sky)]">
                          <InlineIcon variant="shield" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">Cartes de visite</p>
                          <p className="mt-1 text-xs text-white/65">Impact immédiat, infos claires, finition premium.</p>
                        </div>
                      </div>
                    </GlassCard>
                    <GlassCard className="sm:col-span-2">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm font-semibold text-white">Kit web cohérent</p>
                          <p className="mt-1 text-xs text-white/65">Boutons, cartes, animations: la même signature partout.</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="h-3 w-10 rounded-full bg-[color:var(--nouvibat-sky)]" />
                          <span className="h-3 w-10 rounded-full bg-[color:var(--nouvibat-sand)]" />
                          <span className="h-3 w-10 rounded-full bg-[color:var(--nouvibat-forest)]" />
                          <span className="h-3 w-10 rounded-full bg-[color:var(--nouvibat-steel)]" />
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                  >
                    <GlassCard className="p-0">
                      <div className="grid gap-0 sm:grid-cols-2">
                        <div className="relative">
                          <img src={IMAGES.crew} alt="Équipe et chantier" className="h-56 w-full object-cover sm:h-full" loading="lazy" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4">
                            <p className="text-sm font-semibold text-white">Rassurer en un regard</p>
                            <p className="mt-1 text-xs text-white/70">Photos authentiques, preuves, et méthode.</p>
                          </div>
                        </div>
                        <div className="p-5">
                          <p className="text-xs text-white/60">Composition de page</p>
                          <p className="mt-2 text-lg font-semibold text-white">Sections qui respirent</p>
                          <p className="mt-2 text-sm leading-relaxed text-white/70">
                            Le site met en avant les spécialités, les zones couvertes, les engagements qualité, et des appels à l’action
                            toujours visibles, sans jamais saturer l’écran.
                          </p>
                          <div className="mt-4 grid gap-2">
                            {[
                              { k: "Accroche", v: "Clair + bénéfice" },
                              { k: "Preuves", v: "Avant / après + avis" },
                              { k: "Action", v: "Devis rapide" },
                            ].map((row) => (
                              <div key={row.k} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
                                <span className="text-white/70">{row.k}</span>
                                <span className="font-semibold text-white/90">{row.v}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          <section data-section="seo" className="relative isolate overflow-hidden py-16 sm:py-20">
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-gradient-to-b from-[#06090d] via-[#070b11] to-[#06090d]" />
              <div className="absolute right-[-140px] top-[-140px] h-[520px] w-[520px] rounded-full bg-[color:var(--nouvibat-sand)]/12 blur-3xl" />
              <div className="absolute left-[-140px] bottom-[-140px] h-[520px] w-[520px] rounded-full bg-[color:var(--nouvibat-sky)]/10 blur-3xl" />
            </div>

            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <SectionKicker
                label="SEO local"
                title="Pensé pour apparaître là où les clients cherchent"
                subtitle="Structure claire, balises cohérentes, pages par spécialité et zone géographique: une base solide pour Google et pour l’humain."
              />

              <div className="mt-10 grid gap-5 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <GlassCard>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">Résumé SEO (mock)</p>
                        <p className="mt-1 text-xs text-white/60">Aperçu des signaux visibles côté page</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">Temps de chargement</span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">Lisibilité</span>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {[
                        { title: "Titres & sections", desc: "H1 unique, hiérarchie nette, mots clés locaux intégrés." },
                        { title: "Contenu par spécialité", desc: "Électricité, plomberie, plâtrerie: pages dédiées + preuves." },
                        { title: "Zones couvertes", desc: "Creil, Oise, alentours: rassurer et qualifier la demande." },
                        { title: "CTA visibles", desc: "Devis et contact accessibles à chaque moment clé." },
                      ].map((c) => (
                        <div key={c.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
                          <p className="text-sm font-semibold text-white">{c.title}</p>
                          <p className="mt-2 text-sm leading-relaxed text-white/70">{c.desc}</p>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </div>

                <div className="lg:col-span-5">
                  <GlassCard className="h-full">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">Visibilité (mock)</p>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">Derniers 30 jours</span>
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/25 p-4">
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-xs text-white/60">Demandes de devis</p>
                          <p className="mt-1 text-2xl font-semibold text-white">+38%</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-white/60">Recherches locales</p>
                          <p className="mt-1 text-sm font-semibold text-white/90">Creil • Oise</p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-end gap-2">
                        {[12, 18, 16, 26, 22, 34, 30, 42, 38, 48, 44, 56].map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 8, opacity: 0.2 }}
                            whileInView={{ height: h, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.02 }}
                            className="w-full rounded-lg bg-gradient-to-t from-[color:var(--nouvibat-sky)]/60 to-[color:var(--nouvibat-sand)]/35"
                            style={{ minHeight: 10 }}
                          />
                        ))}
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-white/55">
                        <span>Jour 1</span>
                        <span>Jour 30</span>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-2 text-xs text-white/75">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[color:var(--nouvibat-sand)]/18 text-[color:var(--nouvibat-sand)]">
                          <InlineIcon variant="pin" />
                        </span>
                        <div>
                          <p className="font-semibold text-white">Ciblage local</p>
                          <p className="mt-0.5 text-[11px] text-white/60">Optimisé pour les recherches “près de chez moi”.</p>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </div>
            </div>
          </section>

          <section data-section="avis" className="relative isolate overflow-hidden py-16 sm:py-20">
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-gradient-to-b from-[#06090d] via-black/65 to-[#06090d]" />
              <div className="absolute inset-0 opacity-70 nouvibat-grid" />
            </div>

            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <SectionKicker
                label="Confiance"
                title="Des signaux forts qui rassurent"
                subtitle="Preuves, avis, méthode: l’utilisateur comprend vite, se projette, et passe à l’action sans friction."
              />

              <div className="mt-10 grid gap-5 lg:grid-cols-3">
                {reviews.map((r) => (
                  <motion.div
                    key={r.name}
                    initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                  >
                    <GlassCard className="h-full">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-white">{r.name}</p>
                          <p className="mt-1 text-xs text-white/60">Client local</p>
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
                          {r.note}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-white/75">{r.text}</p>
                      <div className="mt-5 flex items-center gap-1 text-[color:var(--nouvibat-sand)]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.7 7-6.3-3.7-6.3 3.7 1.7-7L2 9.3l7.1-.7L12 2z" />
                          </svg>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section data-section="contact" className="relative isolate overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-gradient-to-b from-[#06090d] via-[#070b11] to-[#06090d]" />
              <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--nouvibat-sky)]/12 blur-3xl" />
            </div>

            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
                <div className="lg:col-span-7">
                  <GlassCard className="h-full">
                    <p className="text-xs text-white/60">Contact & devis (mock)</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Une demande, une réponse claire</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      Démonstration visuelle: le module est volontairement non fonctionnel, mais conçu pour être rapide, lisible, et mobile-first.
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {[
                        { label: "Nom", value: "Votre nom" },
                        { label: "Téléphone", value: "06 00 00 00 00" },
                        { label: "Ville", value: "Creil" },
                        { label: "Spécialité", value: "Électricité / Plomberie / Plâtrerie" },
                      ].map((f) => (
                        <div key={f.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                          <p className="text-[11px] text-white/60">{f.label}</p>
                          <p className="mt-1 text-sm font-semibold text-white/85">{f.value}</p>
                        </div>
                      ))}
                      <div className="sm:col-span-2 rounded-xl border border-white/10 bg-white/5 p-4">
                        <p className="text-[11px] text-white/60">Message</p>
                        <p className="mt-1 text-sm font-semibold text-white/85">
                          Décrivez votre projet en quelques lignes (surface, urgence, contraintes).
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[color:var(--nouvibat-sand)] px-5 py-3 text-sm font-semibold text-black shadow-[0_18px_60px_rgba(210,180,140,0.22)]"
                      >
                        <InlineIcon variant="spark" />
                        <span>Envoyer la demande</span>
                      </motion.button>
                      <div className="flex items-center gap-2 text-xs text-white/65">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                          <InlineIcon variant="shield" />
                        </span>
                        <div>
                          <p className="font-semibold text-white/80">Engagement</p>
                          <p className="text-[11px] text-white/60">Retour sous 24h • Devis sous 48h</p>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>

                <div className="lg:col-span-5">
                  <GlassCard className="h-full p-0">
                    <div className="relative h-full overflow-hidden rounded-2xl">
                      <img src={IMAGES.hero} alt="Façade et travaux" className="absolute inset-0 h-full w-full object-cover opacity-80" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-black/80" />
                      <div className="relative flex h-full flex-col justify-between p-6">
                        <div>
                          <p className="text-xs text-white/70">Zone d’intervention</p>
                          <p className="mt-1 text-2xl font-semibold text-white">Creil • Oise • alentours</p>
                          <p className="mt-3 text-sm leading-relaxed text-white/70">
                            Une vitrine locale: pages par spécialité, preuves de qualité, et un parcours fluide jusqu’au devis.
                          </p>
                        </div>
                        <div className="grid gap-3">
                          {[
                            { k: "Disponibilité", v: "À planifier" },
                            { k: "Urgences", v: "Selon créneau" },
                            { k: "Suivi", v: "Transparent" },
                          ].map((row) => (
                            <div key={row.k} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm backdrop-blur">
                              <span className="text-white/70">{row.k}</span>
                              <span className="font-semibold text-white/90">{row.v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SmoothFooter brand="Nouvibat" onNavigate={scrollTo} />
      </div>
    </MotionConfig>
  );
}

