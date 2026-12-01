import { Skeleton } from "@/components/ui/skeleton";

export default function FaqLoading() {
  return (
    <div
      role="status"
      aria-label="Memuat pertanyaan umum"
      className="bg-[#faf6ee] pt-28 pb-20 sm:pt-32"
    >
      <div className="container-baren max-w-4xl space-y-8">
        <div className="space-y-3 border-b border-[#2f180a]/12 pb-6">
          <Skeleton variant="light" className="h-4 w-32" />
          <Skeleton variant="light" className="h-9 w-72" />
          <Skeleton variant="light" className="h-4 w-96 max-w-full" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton
              key={i}
              variant="light"
              className="h-16 w-full rounded-2xl"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
