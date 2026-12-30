import type { ReactNode } from "react";
import { ClientText } from "@/components/ui/ClientText";
import type { ClientContent } from "@/content/clientContent";
import { homeContent } from "@/content/home";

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

/** Adresa, programul și telefonul, la Contact și în footer. */
export function ContactDetails({ className }: { className: string }) {
  const { address, schedule, phone } = homeContent.contact;

  return (
    <dl className={className}>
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
  );
}
