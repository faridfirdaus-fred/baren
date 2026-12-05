import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getAllPublishedNews } from "@/lib/news-content";
import { resolvePublicAssetUrl } from "@/lib/assets-url";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Berita & Dokumentasi Event | BAREN",
  description:
    "Kabar terbaru, dokumentasi pameran komunitas, dan catatan pengembangan game BAREN.",
};

export default async function NewsIndexPage() {
  const items = await getAllPublishedNews();

  return (
    <div className="bg-[#f2eadc] pt-28 pb-20 text-[#2f180a] sm:pt-32">
      <div className="container-baren">
        <div className="mb-10 border-b border-[#2f180a]/12 pb-6">
          <Link
            href="/#berita"
            className="inline-block text-xs font-bold uppercase tracking-wider text-[#c83820] transition-colors hover:text-[#a72d18]"
          >
            &larr; Kembali ke Beranda
          </Link>
          <div className="mt-3">
            <span className="pill-eyebrow">KABAR TERBARU</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#2f180a] sm:text-4xl">
            Berita &amp; Dokumentasi Event
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#542d14] sm:text-base">
            Kumpulan kabar terbaru, foto keseruan pameran booth komunitas, dan
            perkembangan permainan BAREN.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-[#2f180a]/15 bg-[#faf6ee] p-12 text-center text-sm font-medium text-[#8c7b6d]">
            Belum ada artikel yang dipublikasikan.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const coverSrc =
                (item.coverUrl && resolvePublicAssetUrl(item.coverUrl)) ||
                item.coverUrl ||
                "/art/event-art.jpg";
              return (
                <Link
                  key={item.id}
                  href={`/berita/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[#2f180a]/12 bg-[#faf6ee] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-video overflow-hidden bg-[#2f180a]">
                    <Image
                      src={coverSrc}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      alt={item.title}
                      unoptimized
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c7b6d]">
                      {item.publishedAt
                        ? new Date(item.publishedAt).toLocaleDateString(
                            "id-ID",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            },
                          )
                        : "PEMBARUAN"}
                    </span>
                    <h2 className="mt-1.5 text-lg leading-snug font-black tracking-tight text-[#2f180a] transition-colors group-hover:text-[#c83820]">
                      {item.title}
                    </h2>
                    {item.excerpt && (
                      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#542d14]">
                        {item.excerpt}
                      </p>
                    )}
                    <div className="mt-5 flex items-center gap-1 text-xs font-black uppercase tracking-wider text-[#c83820]">
                      <span>Lihat selengkapnya</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
