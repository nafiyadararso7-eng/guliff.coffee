import { motion } from "framer-motion";
import { Coffee, Leaf, Heart } from "lucide-react";
import chemex from "@/assets/chemex.jpg";
import interior from "@/assets/interior-1.jpg";
import { SectionHeading } from "./SectionHeading";

const pillars = [
  {
    icon: Coffee,
    title: "Single-Origin Craft",
    body: "Beans sourced from Ethiopian highlands, roasted in small batches for clarity and depth.",
  },
  {
    icon: Leaf,
    title: "Rooted in Culture",
    body: "Every cup honors the birthplace of coffee — a centuries-old ritual reimagined.",
  },
  {
    icon: Heart,
    title: "Spaces to Linger",
    body: "Calm interiors, warm light, and seats designed for conversations that don't end.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Story"
          title={
            <>
              Coffee, the <em className="not-italic text-primary">Ethiopian</em> way.
            </>
          }
          description="Gulifa Coffee was born in Addis Ababa with a quiet ambition — to share the soul of Ethiopian coffee with the world, one carefully poured cup at a time."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative col-span-3 overflow-hidden rounded-[2rem] shadow-[var(--shadow-soft)]"
          >
            <img
              src={interior}
              alt="Gulifa Coffee interior"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative col-span-2 overflow-hidden rounded-[2rem] shadow-[var(--shadow-soft)]"
          >
            <img
              src={chemex}
              alt="Pour over chemex"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group rounded-3xl border border-border/60 bg-card p-8 transition-all hover:border-primary/30 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-medium text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
