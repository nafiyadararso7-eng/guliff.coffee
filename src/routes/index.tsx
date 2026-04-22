import { createFileRoute } from "@tanstack/react-router";
import { ScrollExpandMedia } from "@/components/ui/scroll-expansion-hero";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Locations } from "@/components/Locations";
import { Gallery } from "@/components/Gallery";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

import storefront from "@/assets/storefront.jpg";
import drinks from "@/assets/drinks-flight.jpg";
import logo from "@/assets/gulifa-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gulifa Coffee — Freshly Brewed in the Heart of Addis Ababa" },
      {
        name: "description",
        content:
          "Discover handcrafted coffee, cozy spaces, and unforgettable moments at Gulifa Coffee. Three premium cafés across Addis Ababa.",
      },
      { property: "og:title", content: "Gulifa Coffee — Addis Ababa" },
      {
        property: "og:description",
        content: "Handcrafted Ethiopian coffee. Three cafés. One feeling.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background">
      <Navbar />
      <ScrollExpandMedia
        mediaSrc={drinks}
        bgImageSrc={storefront}
        logoSrc={logo}
        title="Gulifa Coffee"
        date="Addis Ababa"
        scrollToExpand="Scroll to Experience"
        textBlend={false}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Freshly Brewed in the Heart of Addis Ababa
          </p>
          <h3 className="mt-4 font-display text-3xl md:text-5xl font-medium text-foreground">
            Experience Coffee Like Never Before
          </h3>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Discover handcrafted coffee, cozy spaces, and unforgettable moments at Gulifa Coffee.
          </p>
        </div>
      </ScrollExpandMedia>
      <About />
      <Locations />
      <Gallery />
      <FinalCTA />
      <Footer />
    </div>
  );
}
