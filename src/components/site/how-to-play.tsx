import Image from "next/image";
import { Play } from "lucide-react";
import { ScrollRevealWrapper } from "@/components/site/scroll-reveal-wrapper";
import type {
  HowToPlayContent,
  HowToPlayStep,
} from "@/lib/how-to-play-content";
import { resolvePublicAssetUrl } from "@/lib/assets-url";

type Props = {
  content: HowToPlayContent;
  title?: string | null;
};

const DEFAULT_STEPS: HowToPlayStep[] = [
  {
    id: 1,
    step: 1,
    title: "Sentuh Benteng & Ambil Status FRESH",
    description:
      "Mulai dari markas timmu untuk mengisi energi FRESH agar bisa mengejar dan menangkap lawan.",
    mediaUrl: "",
    sortOrder: 1,
  },
  {
    id: 2,
    step: 2,
    title: "Kejar & Tangkap Lawan ke Tahanan",
    description:
      "Kejar pemain lawan di arena, tekan tombol Tag untuk memasukkannya ke Zona Tahanan.",
    mediaUrl: "",
    sortOrder: 2,
  },
  {
    id: 3,
    step: 3,
    title: "Selamatkan Rekan Satu Tim",
    description:
      "Sentuh rantai kawan yang tertahan untuk membebaskannya lalu lari kembali ke benteng sendiri.",
    mediaUrl: "",
    sortOrder: 3,
  },
  {
    id: 4,
    step: 4,
    title: "Rebut Benteng Lawan (BAREN!)",
    description:
      "Kuasai benteng lawan atau tahan seluruh anggota tim lawan untuk memenangkan ronde!",
    mediaUrl: "",
    sortOrder: 4,
  },
];

export function HowToPlay({ content, title }: Props) {
  const resolvedTitle = title?.trim() || "Mudah dipelajari dalam semenit";

  const stepsToDisplay =
    content.steps.length > 0 ? content.steps : DEFAULT_STEPS;

  return (
    <ScrollRevealWrapper>
      <section
        id="cara-main"
        className="relative w-full overflow-hidden bg-[#f2eadc] py-16 text-[#2f180a] sm:py-24"
      >
        <div className="container-baren">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
            <span className="pill-eyebrow">CARA MAIN</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#2f180a] sm:text-4xl lg:text-5xl">
              {resolvedTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Kolom Kiri: Video Demo Gameplay */}
            <div className="relative lg:col-span-6">
              <div className="group relative overflow-hidden rounded-3xl border-4 border-[#542d14] bg-[#422310] p-3 shadow-2xl">
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#2f180a]">
                  {content.videoUrl ? (
                    <video
                      className="h-full w-full object-cover"
                      controls
                      poster="/media/baren-village-keyart.jpg"
                    >
                      <source
                        src={
                          resolvePublicAssetUrl(content.videoUrl) ||
                          content.videoUrl
                        }
                        type="video/mp4"
                      />
                      Browser Anda tidak mendukung video demo.
                    </video>
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2f180a] to-[#1f1007] p-6 text-center">
                      <Image
                        src="/media/baren-village-keyart.jpg"
                        alt="Demo Gameplay BAREN"
                        fill
                        className="object-cover opacity-60"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-[#2f180a]/40 backdrop-blur-[1px]" />
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#c83820] text-white shadow-lg transition-transform hover:scale-110">
                          <Play className="ml-1 h-8 w-8 fill-white" />
                        </div>
                        <span className="rounded-full border border-white/20 bg-[#2f180a]/80 px-4 py-1 text-xs font-black uppercase tracking-wider text-white">
                          VIDEO DEMO GAMEPLAY
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Kolom Kanan: 4 Langkah Bernomor */}
            <div className="flex flex-col gap-3.5 sm:gap-4 lg:col-span-6">
              {stepsToDisplay.map((step, idx) => (
                <div
                  key={step.id || idx}
                  className="flex items-start gap-4 rounded-2xl border-2 border-[#2f180a]/12 bg-[#faf6ee] p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c83820] text-lg font-black text-white shadow-md sm:h-11 sm:w-11">
                    {step.step || idx + 1}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="text-base font-black tracking-tight text-[#2f180a] sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#542d14] sm:text-sm">
                      {step.description}
                    </p>
                    {step.mediaUrl && (
                      <div className="relative mt-3 aspect-video w-full max-w-xs overflow-hidden rounded-xl border border-[#2f180a]/15 bg-[#f2eadc]">
                        <Image
                          src={
                            resolvePublicAssetUrl(step.mediaUrl) ||
                            step.mediaUrl
                          }
                          alt={step.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ScrollRevealWrapper>
  );
}
