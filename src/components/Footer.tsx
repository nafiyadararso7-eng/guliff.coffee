import logo from "@/assets/gulifa-logo.png";
import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Gulifa Coffee" className="h-10 w-10 object-contain" />
          <div>
            <p className="font-display text-lg font-semibold text-foreground">Gulifa Coffee</p>
            <p className="text-xs text-muted-foreground">Addis Ababa, Ethiopia</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#locations" className="hover:text-primary">Locations</a>
          <a href="#menu" className="hover:text-primary">Menu</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://www.instagram.com/gulifa_coffee?igsh=MXZxOG5jZDluc3F4cg=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-primary hover:text-primary"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="https://www.tiktok.com/@gulifa_coffee?_r=1&_t=ZS-95dfpy1d7cg"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-primary hover:text-primary"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1Z"/>
            </svg>
          </a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Gulifa Coffee. Brewed with care.
      </p>
    </footer>
  );
}
