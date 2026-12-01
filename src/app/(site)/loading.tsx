import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { BatikDivider } from "@/components/site/batik-divider";

export default function SiteLoading() {
  return (
    <div
      role="status"
      aria-label="Memuat beranda BAREN"
      className="flex w-full flex-col overflow-hidden bg-[#faf6ee] text-[#2f180a]"
    >
      {/* 1. Hero Skeleton */}
      <section className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-ink pt-20">
        <div className="container-baren flex flex-col items-center py-14 text-center lg:py-20">
          <Skeleton
            variant="admin"
            className="mb-6 h-8 w-72 rounded-full bg-white/10"
          />
          <Skeleton
            variant="admin"
            className="h-20 w-[clamp(180px,26vw,340px)] rounded-2xl bg-white/10"
          />
          <Skeleton
            variant="admin"
            className="mt-6 h-8 w-3/4 max-w-2xl bg-white/10"
          />
          <Skeleton
            variant="admin"
            className="mt-3 h-5 w-2/3 max-w-lg bg-white/10"
          />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Skeleton
              variant="admin"
              className="h-12 w-44 rounded-full bg-ember/30"
            />
            <Skeleton
              variant="admin"
              className="h-12 w-36 rounded-full bg-white/10"
            />
          </div>
          <div className="mt-14 flex w-full flex-col items-center border-t border-sand/15 pt-6">
            <Skeleton variant="admin" className="h-4 w-24 bg-white/10" />
            <Skeleton variant="admin" className="mt-3 h-6 w-40 bg-white/10" />
          </div>
        </div>
      </section>

      <BatikDivider />

      {/* 3. Tentang Game Skeleton */}
      <section className="relative w-full bg-[#faf6ee] py-16 sm:py-24">
        <div className="container-baren">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
            <Skeleton variant="light" className="h-7 w-36 rounded-full" />
            <Skeleton
              variant="light"
              className="h-10 w-80 max-w-full sm:h-12"
            />
            <Skeleton variant="light" className="h-5 w-96 max-w-full" />
          </div>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <Skeleton
              variant="light"
              className="aspect-video w-full rounded-3xl"
            />
            <div className="space-y-4">
              <Skeleton variant="light" className="h-8 w-3/4" />
              <SkeletonText variant="light" lines={4} />
              <SkeletonText variant="light" lines={3} />
            </div>
          </div>
        </div>
      </section>

      <BatikDivider />

      {/* 5. Fitur Game Skeleton */}
      <section className="relative w-full bg-[#faf6ee] py-16 sm:py-24">
        <div className="container-baren">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
            <Skeleton variant="light" className="h-7 w-32 rounded-full" />
            <Skeleton
              variant="light"
              className="h-10 w-96 max-w-full sm:h-12"
            />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="space-y-4 rounded-3xl border-2 border-[#2f180a]/10 bg-white p-6 sm:p-8"
              >
                <Skeleton
                  variant="light"
                  className="h-14 w-14 rounded-2xl bg-[#c83820]/10"
                />
                <Skeleton variant="light" className="h-6 w-3/4" />
                <SkeletonText variant="light" lines={3} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Karakter Deck Skeleton (Terang) */}
      <section className="relative w-full border-y border-[#2f180a]/10 bg-white py-16 sm:py-24">
        <div className="container-baren">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-14">
            <Skeleton className="h-10 w-64 max-w-full sm:h-12" />
            <Skeleton className="h-5 w-96 max-w-full" />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="space-y-4 rounded-3xl border border-zinc-200 bg-white p-5"
              >
                <Skeleton className="aspect-square w-full rounded-2xl" />
                <Skeleton className="mx-auto h-6 w-32" />
                <SkeletonText lines={2} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <BatikDivider />

      {/* 8. Cara Main Skeleton */}
      <section className="relative w-full bg-[#faf6ee] py-16 sm:py-24">
        <div className="container-baren">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
            <Skeleton variant="light" className="h-7 w-36 rounded-full" />
            <Skeleton
              variant="light"
              className="h-10 w-80 max-w-full sm:h-12"
            />
          </div>
          <Skeleton
            variant="light"
            className="mx-auto mb-12 aspect-video w-full max-w-4xl rounded-3xl"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="space-y-3 rounded-3xl border-2 border-[#2f180a]/10 bg-white p-6"
              >
                <Skeleton
                  variant="light"
                  className="h-10 w-10 rounded-full bg-[#c83820]/10"
                />
                <Skeleton variant="light" className="h-5 w-3/4" />
                <SkeletonText variant="light" lines={2} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
