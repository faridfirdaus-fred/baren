import { Skeleton } from "@/components/ui/skeleton";

export default function AdminLoginLoading() {
  return (
    <main className="grid min-h-dvh w-full grid-cols-1 bg-[#faf6ee] lg:grid-cols-2">
      <div className="hidden items-center justify-center bg-[#1f1007] p-10 lg:flex xl:p-14">
        <div className="mx-auto w-full max-w-lg">
          <Skeleton className="aspect-video w-full rounded-3xl bg-white/10" />
        </div>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-12">
        <Skeleton variant="light" className="h-5 w-32" />

        <div className="mx-auto my-auto w-full max-w-md py-6">
          <div
            role="status"
            aria-live="polite"
            className="space-y-5 rounded-3xl border-2 border-[#2f180a]/10 bg-white p-7 shadow-xl sm:p-9"
          >
            <div className="flex flex-col items-center space-y-2">
              <Skeleton variant="light" className="h-12 w-12 rounded-2xl" />
              <Skeleton variant="light" className="h-5 w-28 rounded-full" />
              <Skeleton variant="light" className="h-7 w-48" />
              <Skeleton variant="light" className="h-4 w-56" />
            </div>
            <div className="space-y-4">
              <Skeleton variant="light" className="h-11 w-full rounded-xl" />
              <Skeleton variant="light" className="h-11 w-full rounded-xl" />
              <Skeleton variant="light" className="h-11 w-full rounded-full" />
            </div>
            <span className="sr-only">Memuat halaman masuk admin...</span>
          </div>
        </div>

        <div className="flex justify-center">
          <Skeleton variant="light" className="h-4 w-44" />
        </div>
      </div>
    </main>
  );
}
