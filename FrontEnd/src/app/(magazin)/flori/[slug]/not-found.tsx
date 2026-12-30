import { ButtonLink } from "@/components/ui/Button";

export default function FlowerNotFound() {
  return (
    <div className="px-gutter max-w-shop mx-auto grid w-full justify-items-start gap-4 py-6">
      <h1>Nu am găsit buchetul</h1>
      <p>Poate a fost scos din catalog sau adresa este greșită.</p>
      <ButtonLink href="/flori">Vezi toate florile</ButtonLink>
    </div>
  );
}
