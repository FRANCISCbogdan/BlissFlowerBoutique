"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

interface CatalogErrorProps {
  title: string;
  error: unknown;
  retry: () => void;
}

/** Apare dacă o listă de produse sau un produs nu se poate încărca. */
export function CatalogError({ title, error, retry }: CatalogErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      role="alert"
      className="px-gutter max-w-shop mx-auto grid w-full justify-items-start gap-4 py-6"
    >
      <h1>{title}</h1>
      <p>Verifică conexiunea la internet și încearcă din nou.</p>
      <Button onClick={() => retry()}>Încearcă din nou</Button>
    </div>
  );
}
