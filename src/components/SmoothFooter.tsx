import { motion } from "framer-motion";

function SocialPill(props: { label: string }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 backdrop-blur hover:bg-white/10"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--nouvibat-sky)]" />
      <span>{props.label}</span>
    </motion.button>
  );
}

export function SmoothFooter(props: { brand: string; onNavigate: (key: any) => void }) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/35">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(700px 420px at 20% 20%, rgba(74,144,226,0.16), transparent 60%), radial-gradient(700px 420px at 80% 10%, rgba(210,180,140,0.12), transparent 60%)",
          }}
        />
        <div className="absolute inset-0 nouvibat-noise" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
              <span className="text-sm font-semibold text-white">{props.brand}</span>
              <span className="text-xs text-white/60">Bâtiment • Creil</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
              Démo visuelle: identité, cartes de visite et site vitrine optimisé pour le SEO local. Objectif: confiance immédiate, navigation fluide,
              et prise de contact sans friction.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <SocialPill label="Instagram" />
              <SocialPill label="LinkedIn" />
              <SocialPill label="Facebook" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/70">Navigation</p>
                <div className="mt-3 grid gap-2">
                  {[
                    { k: "accueil", l: "Accueil" },
                    { k: "prestations", l: "Spécialités" },
                    { k: "identite", l: "Identité" },
                    { k: "seo", l: "SEO local" },
                    { k: "avis", l: "Avis" },
                  ].map((x) => (
                    <motion.button
                      key={x.k}
                      whileHover={{ x: 2 }}
                      onClick={() => props.onNavigate(x.k)}
                      className="text-left text-sm font-semibold text-white/80 hover:text-white"
                    >
                      {x.l}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/70">Légal</p>
                <div className="mt-3 grid gap-2">
                  {["Mentions légales", "Politique de confidentialité", "Cookies"].map((x) => (
                    <motion.div key={x} whileHover={{ x: 2 }} className="text-sm font-semibold text-white/70">
                      {x}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs text-white/60">Contact (mock)</p>
                <p className="mt-2 text-sm font-semibold text-white">contact@nouvibat.fr</p>
                <p className="mt-1 text-sm font-semibold text-white">03 00 00 00 00</p>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => props.onNavigate("contact")}
                  className="mt-4 w-full rounded-xl bg-[color:var(--nouvibat-sky)] px-4 py-2 text-sm font-semibold text-black"
                >
                  Demander un devis
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {props.brand}. Tous droits réservés.</span>
          <span className="text-white/50">Démo frontend uniquement • Aucun backend</span>
        </div>
      </div>
    </footer>
  );
}

