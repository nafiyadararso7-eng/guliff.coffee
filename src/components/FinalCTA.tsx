import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import interior from "@/assets/interior-1.jpg";

export function FinalCTA() {
  return (
    <section id="contact" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] px-8 py-20 text-center sm:px-16 sm:py-28"
          style={{ background: "var(--gradient-hero)" }}
        >
          <div
            aria-hidden
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url(${interior})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              mixBlendMode: "overlay",
            }}
          />
          <div
            aria-hidden
            className="absolute -bottom-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
            style={{ background: "var(--primary-glow)" }}
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Open Daily
            </span>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.05] text-white sm:text-5xl md:text-6xl">
              Visit Your Nearest <em className="not-italic" style={{ color: "var(--primary-glow)" }}>Gulifa Coffee</em> Today
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base text-white/70 sm:text-lg">
              Pull up a chair. The kettle's already on.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#locations"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-foreground transition-all hover:scale-[1.02]"
              >
                <Phone className="h-4 w-4" />
                Call a Branch
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#locations"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition-all hover:bg-white/10"
              >
                See Locations
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
