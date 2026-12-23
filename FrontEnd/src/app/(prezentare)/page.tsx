import { Hero } from "@/components/hero/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedBouquets } from "@/components/home/FeaturedBouquets";
import { HowToOrder } from "@/components/home/HowToOrder";
import { OrderLink } from "@/components/home/OrderLink";
import { StickyOrder } from "@/components/home/StickyOrder";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedBouquets />
      <AboutSection />
      <HowToOrder />
      <ContactSection />
      <StickyOrder>
        <OrderLink />
      </StickyOrder>
    </>
  );
}
