import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

export default function NewsIndexLoading() {
  return (
    <div
      role="status"
      aria-label="Memuat artikel berita"
      className="bg-[#f2eadc] pt-28 pb-20 sm:pt-32"
    >
      <div className="container-baren">
        <div className="mb-10 space-y-3 border-b border-[#2f180a]/12 pb-6">
          <Skeleton variant="light" className="h-4 w-32" />
          <Skeleton variant="light" className="h-9 w-72" />
          <Skeleton variant="light" className="h-4 w-96 max-w-full" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-3xl border-2 border-[#2f180a]/10 bg-[#faf6ee]"
            >
              <Skeleton
                variant="light"
                className="aspect-video w-full rounded-none"
              />
              <div className="space-y-3 p-6">
                <Skeleton variant="light" className="h-3 w-24" />
                <Skeleton variant="light" className="h-5 w-4/5" />
                <SkeletonText variant="light" lines={2} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
