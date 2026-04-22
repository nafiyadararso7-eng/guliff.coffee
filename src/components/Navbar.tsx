import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/gulifa-logo.png";

const links = [
  { label: "About", href: "#about" },
  { label: "Locations", href: "#locations" },
  { label: "Menu", href: "#menu" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 50);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed left-1/2 top-4 z-50 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2"
        >
          <nav className="glass flex items-center justify-between rounded-full px-3 py-2 shadow-[var(--shadow-soft)] sm:px-4">
            <a href="#top" className="flex items-center gap-2 pl-2">
              <img
                src={logo}
                alt="Gulifa Coffee"
                className="h-18 w-auto object-contain"
                style={{ height: "4.5rem" }}
              />
            </a>

            <ul className="hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="rounded-full px-4 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-primary/5 hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href="#locations"
                className="hidden rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 sm:inline-flex"
              >
                Visit Us
              </a>
              <button
                aria-label="Toggle menu"
                onClick={() => setOpen((o) => !o)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground md:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass mt-2 overflow-hidden rounded-3xl p-4 md:hidden"
              >
                <ul className="flex flex-col gap-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl px-4 py-3 text-sm font-medium text-foreground/80 hover:bg-primary/5"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#locations"
                      onClick={() => setOpen(false)}
                      className="mt-1 block rounded-2xl bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground"
                    >
                      Visit Us
                    </a>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
