import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import drinks from "@/assets/drinks-flight.jpg";
import lattes from "@/assets/lattes.jpg";
import strawberry from "@/assets/strawberry-croissant.jpg";
import chemex from "@/assets/chemex.jpg";
import interior2 from "@/assets/interior-2.jpg";
import storefront from "@/assets/storefront.jpg";

const items = [
  { src: drinks, label: "Signature Flight", className: "md:col-span-2 md:row-span-2 aspect-square" },
  { src: lattes, label: "Iced Lattes", className: "aspect-[4/5]" },
  { src: strawberry, label: "Pastries", className: "aspect-[4/5]" },
  { src: chemex, label: "Pour Over", className: "aspect-square md:col-span-1" },
  { src: interior2, label: "Atmosphere", className: "aspect-[4/5]" },
  { src: storefront, label: "Storefront", className: "aspect-[4/5]" },
];

export function Gallery() {
  return (
    <section id="menu" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Menu & Moments"
          title={
            <>
              Crafted with <em className="not-italic text-primary">care</em>.
            </>
          }
          description="From silky lattes to fresh fruit refreshers, every item is made to order with seasonal ingredients."
        />

        <div className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:auto-rows-[220px]">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl shadow-[var(--shadow-soft)] ${it.className}`}
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute bottom-4 left-4 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="glass-dark rounded-full px-3 py-1 text-xs font-medium text-white">
                  {it.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
