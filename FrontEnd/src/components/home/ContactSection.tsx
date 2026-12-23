import type { ReactNode } from "react";
import { homeContent, type ClientContent } from "@/content/home";
import { ClientText } from "./ClientText";
import { HomeSection } from "./HomeSection";
import { OrderLink } from "./OrderLink";

function ContactItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid content-start gap-1">
      <dt className="font-semibold">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/** Numărul se poate apela doar după ce este completat. */
function Phone({ phone }: { phone: ClientContent }) {
  if (typeof phone !== "string") return <ClientText content={phone} />;
  return (
    <a
      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
      className="inline-flex min-h-12 items-center underline underline-offset-4"
    >
      {phone}
    </a>
  );
}

export function ContactSection() {
  const { address, schedule, phone } = homeContent.contact;

  return (
    <HomeSection id="contact" title="Contact" className="bg-tint-strong">
      <dl className="grid gap-6 md:grid-cols-3 md:gap-12">
        <ContactItem label="Adresă">
          <ClientText content={address} />
        </ContactItem>
        <ContactItem label="Program">
          <ClientText content={schedule} />
        </ContactItem>
        <ContactItem label="Telefon">
          <Phone phone={phone} />
        </ContactItem>
      </dl>
      {/* Cât timp se vede butonul acesta, StickyOrder îl ascunde pe cel lipit. */}
      <div data-hides-sticky-order>
        <OrderLink className="max-md:portrait:w-full" />
      </div>
    </HomeSection>
  );
}
