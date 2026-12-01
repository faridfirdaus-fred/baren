import Image from "next/image";
import { Heart } from "lucide-react";
import { ScrollRevealWrapper } from "@/components/site/scroll-reveal-wrapper";
import { joinWishlistAction } from "@/components/site/actions";

export function DownloadSection({
  isLoggedIn = false,
}: {
  isLoggedIn?: boolean;
}) {
  return (
    <ScrollRevealWrapper>
      <section
        id="unduh"
        className="relative w-full overflow-hidden bg-[#faf6ee] py-16 text-[#2f180a] sm:py-24"
      >
        <div id="wishlist" className="container-baren">
          <div className="relative overflow-hidden rounded-3xl border-4 border-[#422310] bg-[#2f180a] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#2f180a] via-[#2f180a]/90 to-transparent" />

            <div className="absolute top-0 right-0 z-0 h-full w-full opacity-40 sm:w-2/3 sm:opacity-75">
              <Image
                src="/media/baren-village-keyart.jpg"
                alt="Arena BAREN"
                fill
                className="object-cover object-right"
                unoptimized
              />
            </div>

            <div className="relative z-20 flex max-w-xl flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f59e0b] bg-[#f59e0b]/20 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#f59e0b]">
                <span>{"//"} Segera Hadir</span> di Steam
              </div>

              <h2 className="text-3xl leading-tight font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                Jadilah pemain pertama
              </h2>

              <p className="text-base leading-relaxed font-medium text-[#faf6ee]/85 sm:text-lg">
                Masuk dengan Google dan daftarkan emailmu ke wishlist. Kami
                kabari begitu BAREN siap dimainkan di Steam.
              </p>

              <div className="pt-4">
                {isLoggedIn ? (
                  <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-white/30 bg-[#10b981] px-8 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-lg">
                    <span>✓</span> Sudah Terdaftar
                  </div>
                ) : (
                  <form action={joinWishlistAction}>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#e4572e] bg-[#c83820] px-8 py-3.5 text-base font-black uppercase tracking-wider text-white shadow-[0_6px_20px_rgba(200,56,32,0.45)] transition-all hover:scale-105 hover:bg-[#a72d18] active:scale-95"
                    >
                      <Heart className="h-5 w-5 fill-white" />
                      <span>Gabung Wishlist</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollRevealWrapper>
  );
}
