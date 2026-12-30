import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { FeaturedBouquets } from "./FeaturedBouquets";
import { HowToOrder } from "./HowToOrder";
import { VaseSection } from "./VaseSection";
import { WreathsRow } from "./WreathsRow";

/** Secțiunile de sub hero, pe prima pagină. */
export function HomeContent() {
  return (
    <>
      <FeaturedBouquets />
      <VaseSection />
      <AboutSection />
      <WreathsRow />
      <HowToOrder />
      <ContactSection />
    </>
  );
}
