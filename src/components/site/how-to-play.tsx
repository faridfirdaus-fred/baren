"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Play } from "lucide-react";
import { ScrollRevealWrapper } from "@/components/site/scroll-reveal-wrapper";
import type { HowToPlayContent } from "@/lib/how-to-play-content";
import { DEFAULT_HOW_TO_PLAY_STEPS } from "@/lib/how-to-play-defaults";
import { resolvePublicAssetUrl } from "@/lib/assets-url";

type Props = {
  content: HowToPlayContent;
  title?: string | null;
};

export function HowToPlay({ content, title }: Props) {
  const resolvedTitle = title?.trim() || "Mudah dipelajari dalam semenit";

  const stepsToDisplay =
    content.steps.length > 0 ? content.steps : DEFAULT_HOW_TO_PLAY_STEPS;

  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <ScrollRevealWrapper>
      <section
        id="cara-main"
        className="relative w-full overflow-hidden bg-[#f2eadc] py-14 text-[#2f180a] sm:py-20"
      >
        <div className="container-baren">
          <div className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#2f180a] sm:text-4xl lg:text-5xl">
              {resolvedTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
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

            {/* Kolom Kanan: Langkah Bernomor (Accordion Ringkas) */}
            <div className="flex flex-col gap-2.5 sm:gap-3 lg:col-span-6">
              {stepsToDisplay.map((step, idx) => {
                const isActive = activeIndex === idx;
                const panelId = `cara-main-step-panel-${step.id || idx}`;
                const hasMedia = Boolean(step.mediaUrl?.trim());

                return (
                  <div
                    key={step.id || idx}
                    className={`rounded-2xl border-2 transition-all duration-200 ${
                      isActive
                        ? "border-[#c83820]/35 bg-[#faf6ee] shadow-md"
                        : "border-[#2f180a]/10 bg-[#faf6ee]/75 hover:border-[#2f180a]/25 hover:bg-[#faf6ee]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev === idx ? -1 : idx))
                      }
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      className="flex w-full cursor-pointer items-start gap-3.5 p-3.5 text-left sm:p-4"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-black transition-colors sm:h-10 sm:w-10 sm:text-base ${
                          isActive
                            ? "bg-[#c83820] text-white shadow-sm"
                            : "bg-[#2f180a]/10 text-[#2f180a]"
                        }`}
                      >
                        {step.step || idx + 1}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-black tracking-tight text-[#2f180a] sm:text-base">
                            {step.title}
                          </h3>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                              isActive
                                ? "rotate-180 text-[#c83820]"
                                : "text-[#542d14]/60"
                            }`}
                            aria-hidden="true"
                          />
                        </div>

                        {step.description && (
                          <p
                            className={`mt-0.5 text-xs leading-relaxed text-[#542d14] sm:text-sm ${
                              isActive ? "" : "line-clamp-1 opacity-80"
                            }`}
                          >
                            {step.description}
                          </p>
                        )}
                      </div>
                    </button>

                    {hasMedia && (
                      <div
                        id={panelId}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-3.5 pt-0 pb-3.5 pl-16 sm:px-4 sm:pb-4 sm:pl-[4.5rem]">
                            <div className="relative aspect-video w-full max-w-sm overflow-hidden rounded-xl border border-[#2f180a]/15 bg-[#f2eadc]">
                              <Image
                                src={
                                  resolvePublicAssetUrl(step.mediaUrl) ||
                                  step.mediaUrl ||
                                  ""
                                }
                                alt={step.title}
                                fill
                                className="object-cover"
                                unoptimized
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </ScrollRevealWrapper>
  );
}
