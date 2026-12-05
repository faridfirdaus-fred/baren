import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";

import { auth } from "@/auth";
import { AdminLoginForm } from "@/components/admin/login-form";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Masuk Panel Admin | BAREN",
  description: "Halaman masuk khusus administrator BAREN.",
};

type PageProps = {
  searchParams?: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: PageProps) {
  try {
    const session = await auth();
    const role = (session?.user as { role?: string } | undefined)?.role;
    if (session?.user && role === "admin") redirect("/admin");
  } catch {
    // Tanpa DB/env saat build: tampilkan form login saja.
  }

  const params = searchParams ? await searchParams : undefined;
  const accessDenied = params?.error === "AksesDitolak";

  return (
    <main className="relative flex min-h-dvh w-full overflow-x-clip bg-[#faf6ee] text-[#2f180a]">
      <div className="grid min-h-dvh w-full grid-cols-1 lg:grid-cols-2">
        {/* Kolom Kiri: Showcase Banner Utuh (50%) */}
        <div className="relative hidden items-center justify-center overflow-hidden bg-[#1f1007] p-10 lg:flex xl:p-14">
          <Image
            src="/media/baren-village-keyart.jpg"
            alt=""
            fill
            aria-hidden="true"
            className="scale-110 object-cover opacity-20 blur-2xl"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#2f180a]/85 via-[#1f1007]/80 to-[#150b04]/95" />

          <div className="relative z-10 mx-auto w-full max-w-lg">
            <div className="overflow-hidden rounded-3xl border-2 border-[#f59e0b]/25 bg-[#2f180a] shadow-2xl">
              <Image
                src="/media/baren-village-keyart.jpg"
                alt="Banner Desa BAREN"
                width={1920}
                height={1080}
                priority
                sizes="(min-width: 1024px) 512px, 100vw"
                className="h-auto w-full object-contain"
                unoptimized
              />
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Kartu Form Login Admin (50%) */}
        <div className="flex flex-col justify-between bg-[#faf6ee] p-6 sm:p-10 lg:p-12">
          <div className="flex items-center justify-between pb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c7b6d] transition-colors hover:text-[#c83820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c83820]"
            >
              <span aria-hidden="true">&larr;</span> Kembali ke Situs
            </Link>
          </div>

          <div className="mx-auto my-auto w-full max-w-md">
            {/* Banner ringkas di layar kecil/tablet (utuh tanpa terpotong) */}
            <div className="mb-6 overflow-hidden rounded-2xl border-2 border-[#2f180a]/12 bg-[#2f180a] shadow-md lg:hidden">
              <Image
                src="/media/baren-village-keyart.jpg"
                alt="Banner Desa BAREN"
                width={1920}
                height={1080}
                priority
                sizes="(max-width: 1024px) 100vw, 448px"
                className="h-auto w-full object-contain"
                unoptimized
              />
            </div>

            <div className="rounded-3xl border-2 border-[#2f180a]/12 bg-white p-7 shadow-xl sm:p-9">
              <div className="mb-6 flex flex-col items-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2f180a] p-2 shadow-md">
                  <Image
                    src="/brand/baren-logo.webp"
                    alt="Logo BAREN"
                    width={512}
                    height={384}
                    priority
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#10b981]/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#059669]">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>KHUSUS ADMIN</span>
                </div>
                <h1 className="text-2xl font-black tracking-tight text-[#2f180a] sm:text-3xl">
                  Masuk Panel Admin
                </h1>
                <p className="mt-1 text-xs font-medium text-[#8c7b6d]">
                  Gunakan email dan kata sandi admin yang terdaftar.
                </p>
              </div>

              <AdminLoginForm accessDenied={accessDenied} />

              <div className="mt-5 text-center">
                <p className="text-[11px] font-medium text-[#8c7b6d]">
                  Sesi berakhir otomatis setelah 60 menit tidak aktif.
                </p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/"
                className="text-xs font-bold text-[#8c7b6d] transition-colors hover:text-[#c83820]"
              >
                Bukan admin? Kembali ke situs BAREN
              </Link>
            </div>
          </div>

          <div className="pt-6 text-center text-xs text-[#8c7b6d]">
            <span>BAREN &copy; 2026. Hak cipta dilindungi.</span>
          </div>
        </div>
      </div>
    </main>
  );
}
