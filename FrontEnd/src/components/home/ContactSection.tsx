import { ContactDetails } from "./ContactDetails";
import { HomeSection } from "./HomeSection";
import { OrderLink } from "./OrderLink";

export function ContactSection() {
  return (
    <HomeSection id="contact" title="Contact" className="bg-tint-strong md:scroll-mt-20">
      <ContactDetails className="grid gap-6 md:grid-cols-3 md:gap-12" />
      {/* Cât timp se vede butonul acesta, StickyOrder îl ascunde pe cel lipit. */}
      <div data-hides-sticky-order>
        <OrderLink className="max-md:portrait:w-full" />
      </div>
    </HomeSection>
  );
}
