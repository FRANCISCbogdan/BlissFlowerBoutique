import { ButtonLink } from "@/components/ui/Button";

export default function WreathNotFound() {
  return (
    <div className="px-gutter mx-auto grid w-full max-w-7xl justify-items-start gap-4 py-6">
      <h1>Nu am găsit coroana</h1>
      <p>Poate a fost scoasă din catalog sau adresa este greșită.</p>
      <ButtonLink href="/coroane">Vezi toate coroanele</ButtonLink>
    </div>
  );
}
