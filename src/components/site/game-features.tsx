import Image from "next/image";
import { Users, Flag, Home } from "lucide-react";

import { ScrollRevealWrapper } from "@/components/site/scroll-reveal-wrapper";
import type { FeatureItem } from "@/lib/features-content";
import { resolvePublicAssetUrl } from "@/lib/assets-url";

export type GameFeaturesProps = {
  eyebrow?: string | null;
  title?: string | null;
  emptyMessage?: string | null;
  features?: FeatureItem[];
};

const DEFAULT_FEATURES: FeatureItem[] = [
  {
    id: 1,
    title: "Duel Tim 2 vs 2",
    description:
      "Kompak dengan partner, atur strategi, lalu kejar dan tangkap lawan sebelum mereka merebut benteng.",
    iconUrl: "",
    sortOrder: 1,
  },
  {
    id: 2,
    title: "Rebut Benteng",
    description:
      "Tembus penjagaan, sentuh benteng lawan, dan bawa kemenangan pulang ke kampungmu.",
    iconUrl: "",
    sortOrder: 2,
  },
  {
    id: 3,
    title: "Kampung Penuh Warna",
    description:
      "Jelajahi arena bernuansa desa Nusantara dengan rumah panggung, kebun pisang, dan suasana kampung yang hidup.",
    iconUrl: "",
    sortOrder: 3,
  },
];

export function GameFeatures({
  eyebrow,
  title,
  emptyMessage,
  features = [],
}: GameFeaturesProps) {
  const resolvedEyebrow = eyebrow?.trim() || "FITUR GAME";
  const resolvedTitle = title?.trim() || "Kenapa BAREN seru dimainkan?";
  const resolvedEmpty =
    emptyMessage?.trim() || "Fitur permainan sedang disiapkan.";

  const displayFeatures = features.length > 0 ? features : DEFAULT_FEATURES;

  const iconStyles = [
    { bg: "bg-[#c83820]", icon: Users, color: "text-white" },
    { bg: "bg-[#10b981]", icon: Flag, color: "text-white" },
    { bg: "bg-[#2563eb]", icon: Home, color: "text-white" },
  ];

  return (
    <ScrollRevealWrapper>
      <section
        id="fitur"
        className="relative w-full overflow-hidden bg-[#f2eadc] py-16 text-[#2f180a] sm:py-24"
      >
        <div className="container-baren">
          <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
            <span className="pill-eyebrow">{resolvedEyebrow}</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#2f180a] sm:text-4xl lg:text-5xl">
              {resolvedTitle}
            </h2>
          </div>

          {displayFeatures.length === 0 ? (
            <p className="text-center text-[#542d14]">{resolvedEmpty}</p>
          ) : null}
          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            {displayFeatures.map((feature, index) => {
              const iconConfig = iconStyles[index % iconStyles.length];
              const IconComp = iconConfig.icon;
              const hasCustomIcon = Boolean(feature.iconUrl);

              return (
                <article
                  key={feature.id}
                  className="flex flex-col rounded-3xl border-2 border-[#2f180a]/12 bg-[#faf6ee] p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl sm:p-8"
                >
                  <div className="mb-6 flex items-center justify-between">
                    {hasCustomIcon ? (
                      <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-[#2f180a]/10 bg-[#f2eadc]">
                        <Image
                          src={
                            (feature.iconUrl &&
                              resolvePublicAssetUrl(feature.iconUrl)) ||
                            feature.iconUrl ||
                            "/art/feature-1.jpg"
                          }
                          alt={feature.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-full shadow-md ${iconConfig.bg} ${iconConfig.color}`}
                      >
                        <IconComp className="h-7 w-7" />
                      </div>
                    )}
                    <span className="rounded-full border border-[#2f180a]/10 bg-[#f2eadc] px-3 py-1 text-sm font-black text-[#8c7b6d]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-black tracking-tight text-[#2f180a] sm:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#542d14] sm:text-base">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </ScrollRevealWrapper>
  );
}
