import Image from "next/image";
import { resolvePublicAssetUrl } from "@/lib/assets-url";

interface AboutGameProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  screenshotUrl?: string;
}

const DEFAULT_TITLE = "Permainan kampung, rasa pesta modern";

export function AboutGame({
  eyebrow = "TENTANG GAME",
  title = DEFAULT_TITLE,
  description,
  screenshotUrl = "/art/about-art.jpg",
}: AboutGameProps) {
  const defaultDesc =
    "BAREN terinspirasi dari permainan tradisional Baren atau Bebentengan. Dua tim berlomba menjaga benteng sendiri sambil menyusup ke wilayah lawan. Sekali tersentuh, kamu tertangkap! Dimainkan satu layar bersama teman dan keluarga. Aturannya mudah dipelajari, tapi serunya sulit berhenti.";

  const content = description?.trim() || defaultDesc;
  const resolvedTitle = title?.trim() || DEFAULT_TITLE;
  const resolvedImage =
    resolvePublicAssetUrl(screenshotUrl) ||
    screenshotUrl ||
    "/art/about-art.jpg";

  return (
    <section
      id="tentang"
      className="relative w-full overflow-hidden bg-[#f2eadc] py-16 text-[#2f180a] sm:py-24"
    >
      <div className="container-baren">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kolom Kiri: Cerita & Info */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <span className="pill-eyebrow">{eyebrow}</span>

            <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-[#2f180a] sm:text-4xl lg:text-5xl">
              {resolvedTitle}
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-[#542d14] sm:text-lg">
              {content}
            </p>

            {/* 3 Stat Cards */}
            <div className="grid w-full max-w-lg grid-cols-3 gap-3 pt-4 sm:gap-4">
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-[#2f180a]/15 bg-[#faf6ee] p-3.5 text-center shadow-sm sm:p-4">
                <span className="text-lg font-black text-[#c83820] sm:text-2xl">
                  2 vs 2
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#8c7b6d] sm:text-xs">
                  TIM SERU
                </span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-[#2f180a]/15 bg-[#faf6ee] p-3.5 text-center shadow-sm sm:p-4">
                <span className="text-lg font-black text-[#2f180a] sm:text-2xl">
                  Lokal
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#8c7b6d] sm:text-xs">
                  MAIN BARENG
                </span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-[#2f180a]/15 bg-[#faf6ee] p-3.5 text-center shadow-sm sm:p-4">
                <span className="text-lg font-black text-[#f59e0b] sm:text-2xl">
                  Steam
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#8c7b6d] sm:text-xs">
                  SEGERA HADIR
                </span>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Framed Screenshot */}
          <div className="relative lg:col-span-5">
            <div className="group relative overflow-hidden rounded-3xl border-4 border-[#542d14] bg-[#422310] p-3 shadow-2xl">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#2f180a] sm:aspect-4/3">
                <Image
                  src={resolvedImage}
                  alt="Gameplay BAREN di kampung Nusantara"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  unoptimized
                />
              </div>

              <div className="absolute -bottom-1 -left-1 z-10 sm:bottom-4 sm:left-4">
                <span className="inline-block -rotate-3 rounded-full border-2 border-white bg-[#c83820] px-4 py-1.5 text-xs font-black uppercase text-white shadow-lg sm:text-sm">
                  Dari Nusantara!
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
