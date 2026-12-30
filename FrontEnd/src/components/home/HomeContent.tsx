import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { CustomBouquetBand } from "./CustomBouquetBand";
import { FeaturedBouquets } from "./FeaturedBouquets";
import { HowToOrder } from "./HowToOrder";
import { WreathsRow } from "./WreathsRow";

/** Secțiunile de sub hero, pe prima pagină. */
export function HomeContent() {
  return (
    <>
      <FeaturedBouquets />
      <CustomBouquetBand />
      <AboutSection />
      <HowToOrder />
      <WreathsRow />
      <ContactSection />
    </>
  );
}
