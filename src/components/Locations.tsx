import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeading } from "./SectionHeading";

// Open every day 7 AM – 10 PM (local time)
const OPEN_HOUR = 7;
const CLOSE_HOUR = 22;

function useOpenStatus() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  const hour = now.getHours();
  const minute = now.getMinutes();
  const isOpen = hour >= OPEN_HOUR && (hour < CLOSE_HOUR || (hour === CLOSE_HOUR && minute === 0 && false));
  // Strictly open while hour < CLOSE_HOUR (closes at 10:00 PM sharp)
  const open = hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  return { isOpen: open, now };
}
import storefront from "@/assets/storefront.jpg";
import interior1 from "@/assets/interior-1.jpg";
import interior2 from "@/assets/interior-2.jpg";

const locations = [
  {
    name: "Bisrate Gabriel",
    area: "Addis Ababa",
    image: storefront,
    map: "https://maps.app.goo.gl/1TdEuSEMAwTra4a49",
    phone: "0911250046",
  },
  {
    name: "Torhailoch",
    area: "Addis Ababa",
    image: interior1,
    map: "https://maps.app.goo.gl/E5Uu6fshAVqcU4XQ8",
    phone: "0911250046",
  },
  {
    name: "Piassa",
    area: "Addis Ababa",
    image: interior2,
    map: "https://maps.app.goo.gl/o64s4NZQZTEUqseL9",
    phone: "0949628888",
  },
];

export function Locations() {
  const { isOpen } = useOpenStatus();
  return (
    <section id="locations" className="relative bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Find Us"
          title={
            <>
              Three branches. <em className="not-italic text-primary">One feeling.</em>
            </>
          }
          description="Visit any of our cafés across Addis Ababa for the same quiet quality and warm welcome."
        />


        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {locations.map((loc, i) => (
            <motion.article
              key={loc.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-border/60 bg-card transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={loc.image}
                  alt={`Gulifa Coffee — ${loc.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 glass rounded-full px-3 py-1 text-xs font-medium text-foreground">
                  {loc.area}
                </div>
                <div
                  className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-md ${
                    isOpen
                      ? "bg-primary/90 text-primary-foreground"
                      : "bg-foreground/80 text-background"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isOpen ? "bg-white animate-pulse" : "bg-red-400"
                    }`}
                  />
                  {isOpen ? "Open Now" : "Closed"}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-medium text-foreground">{loc.name}</h3>
                <a
                  href={`tel:${loc.phone}`}
                  className="mt-1 text-sm text-muted-foreground hover:text-primary"
                >
                  {loc.phone}
                </a>

                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Open daily · 7 AM – 10 PM</span>
                </div>


                <div className="relative z-20 mt-6 flex gap-2">
                  <a
                    href={loc.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <MapPin className="h-4 w-4" />
                    See on Map
                  </a>
                  <a
                    href={`tel:${loc.phone}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
