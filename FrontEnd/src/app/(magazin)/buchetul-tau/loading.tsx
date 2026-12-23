export default function CustomBouquetLoading() {
  return (
    <div role="status" className="grid gap-4">
      <span className="sr-only">Se încarcă florile</span>
      <div aria-hidden="true" className="h-12" />
      <div aria-hidden="true" className="bg-skeleton h-stage animate-pulse" />
      <div aria-hidden="true" className="px-gutter flex gap-4 overflow-hidden">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="bg-skeleton size-24 shrink-0 animate-pulse rounded-full" />
        ))}
      </div>
    </div>
  );
}
