export default function FlowerLoading() {
  return (
    <div
      role="status"
      className="px-gutter mx-auto grid w-full max-w-7xl gap-4 md:grid-cols-2 md:gap-12 md:py-6"
    >
      <span className="sr-only">Se încarcă buchetul</span>
      <div className="bg-pal h-product-photo animate-pulse rounded-lg md:aspect-4/5 md:h-auto" />
      <div className="grid content-start gap-4">
        <div className="bg-pal h-10 w-3/4 animate-pulse rounded-sm" />
        <div className="bg-pal h-8 w-1/3 animate-pulse rounded-sm" />
        <div className="bg-pal h-16 animate-pulse rounded-sm" />
      </div>
    </div>
  );
}
