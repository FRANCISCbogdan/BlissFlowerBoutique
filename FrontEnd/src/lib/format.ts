const BANI_PER_LEU = 100;

/** 24000 -> „240 lei”, 24050 -> „240,50 lei”. Spațiul nu se rupe pe rândul următor. */
export function formatPrice(priceInBani: number): string {
  const decimals = priceInBani % BANI_PER_LEU === 0 ? 0 : 2;
  const amount = new Intl.NumberFormat("ro-RO", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(priceInBani / BANI_PER_LEU);
  return `${amount}\u00a0lei`;
}
