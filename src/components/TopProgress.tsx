import { motion, useScroll, useSpring } from "framer-motion";

export function TopProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 35, mass: 0.3 });

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[color:var(--nouvibat-sky)] via-white/70 to-[color:var(--nouvibat-sand)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

