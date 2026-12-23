import { ButtonLink } from "@/components/ui/Button";

export default function WreathNotFound() {
  return (
    <div className="px-gutter max-w-shop mx-auto grid w-full justify-items-start gap-4 py-6">
      <h1>Nu am găsit coroana</h1>
      <p>Poate a fost scoasă din catalog sau adresa este greșită.</p>
      <ButtonLink href="/coroane">Vezi toate coroanele</ButtonLink>
    </div>
  );
}
