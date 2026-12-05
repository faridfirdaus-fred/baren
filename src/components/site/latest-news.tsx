import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ScrollRevealWrapper } from "@/components/site/scroll-reveal-wrapper";
import type { NewsItem } from "@/lib/news-content";
import { resolvePublicAssetUrl } from "@/lib/assets-url";

type Props = {
  items: NewsItem[];
  title?: string | null;
  ctaLabel?: string | null;
};

const CATEGORY_TAGS = [
  { label: "PENGUMUMAN", bg: "bg-[#0284c7] text-white" },
  { label: "EVENT", bg: "bg-[#c83820] text-white" },
  { label: "PENGEMBANGAN", bg: "bg-[#d97706] text-white" },
];

export function LatestNews({ items, title, ctaLabel }: Props) {
  if (items.length === 0) return null;
  const resolvedTitle = title?.trim() || "Kabar & Event BAREN";
  const resolvedCta = ctaLabel?.trim() || "Semua Berita";

  return (
    <ScrollRevealWrapper>
      <section
        id="berita"
        className="relative w-full overflow-hidden bg-[#f2eadc] py-16 text-[#2f180a] sm:py-24"
      >
        <div className="container-baren">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
            <div className="flex flex-col items-start gap-3">
              <span className="pill-eyebrow">KABAR TERBARU</span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#2f180a] sm:text-4xl lg:text-5xl">
                {resolvedTitle}
              </h2>
            </div>
            <Link
              href="/berita"
              className="inline-flex items-center gap-1.5 self-start rounded-full border-2 border-[#2f180a]/15 bg-[#faf6ee] px-5 py-2.5 text-sm font-black uppercase tracking-wider text-[#c83820] shadow-sm transition-all hover:text-[#a72d18] hover:shadow sm:self-auto"
            >
              {resolvedCta}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            {items.map((item, idx) => {
              const catTag = CATEGORY_TAGS[idx % CATEGORY_TAGS.length];
              const coverSrc =
                (item.coverUrl && resolvePublicAssetUrl(item.coverUrl)) ||
                item.coverUrl ||
                "/art/event-art.jpg";
              return (
                <Link
                  key={item.id}
                  href={`/berita/${item.slug}`}
                  className="group flex flex-col rounded-3xl border-2 border-[#2f180a]/12 bg-[#faf6ee] p-4 shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl sm:p-5"
                >
                  <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-2xl bg-[#2f180a]">
                    <Image
                      src={coverSrc}
                      fill
                      sizes="(min-width:768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      alt={item.title}
                      unoptimized
                    />
                    <div className="absolute top-3 left-3 z-10">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider shadow-md ${catTag.bg}`}
                      >
                        {catTag.label}
                      </span>
                    </div>
                  </div>

                  <span className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#8c7b6d]">
                    {item.publishedAt
                      ? new Date(item.publishedAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "PEMBARUAN TERBARU"}
                  </span>
                  <h3 className="mb-2 line-clamp-2 text-xl leading-snug font-black tracking-tight text-[#2f180a] transition-colors group-hover:text-[#c83820]">
                    {item.title}
                  </h3>
                  {item.excerpt && (
                    <p className="mb-4 line-clamp-2 flex-1 text-xs leading-relaxed text-[#542d14] sm:text-sm">
                      {item.excerpt}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between border-t border-[#2f180a]/8 pt-3 text-xs font-black uppercase tracking-wider text-[#c83820] transition-transform group-hover:translate-x-0.5">
                    <span>Baca &amp; Lihat Foto</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </ScrollRevealWrapper>
  );
}
