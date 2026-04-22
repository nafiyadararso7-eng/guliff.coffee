import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface AnimatedMarqueeHeroProps {
  tagline: string;
  title: string;
  description: string;
  ctaText: string;
  onCtaClick?: () => void;
  images: string[];
}

export function AnimatedMarqueeHero({
  tagline,
  title,
  description,
  ctaText,
  onCtaClick,
  images,
}: AnimatedMarqueeHeroProps) {
  // Duplicate for seamless marquee
  const row1 = [...images, ...images];
  const row2 = [...images.slice().reverse(), ...images.slice().reverse()];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* soft background wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-soft)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--primary-glow), transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {tagline}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-5xl font-medium leading-[1.05] text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          {title.split(" ").map((word, i) => (
            <span key={i} className="inline-block">
              {word === "Never" || word === "Coffee" ? (
                <em className="not-italic text-primary">{word}</em>
              ) : (
                word
              )}
              {i < title.split(" ").length - 1 && " "}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10"
        >
          <button
            onClick={onCtaClick}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-all hover:scale-[1.02] hover:bg-primary/90"
          >
            {ctaText}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="relative z-10 space-y-4 pb-16"
      >
        <div className="marquee-mask overflow-hidden">
          <motion.div
            className="flex gap-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {row1.map((src, i) => (
              <div
                key={`r1-${i}`}
                className="relative h-48 w-72 flex-shrink-0 overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] sm:h-56 sm:w-80"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </motion.div>
        </div>
        <div className="marquee-mask overflow-hidden">
          <motion.div
            className="flex gap-4"
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          >
            {row2.map((src, i) => (
              <div
                key={`r2-${i}`}
                className="relative h-40 w-60 flex-shrink-0 overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] sm:h-48 sm:w-72"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
