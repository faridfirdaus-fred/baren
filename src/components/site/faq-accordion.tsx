"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useScrollReveal } from "@/lib/use-scroll-reveal";

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqAccordionProps = {
  eyebrow?: string | null;
  title?: string | null;
  items?: FaqItem[];
  hideHeader?: boolean;
};

const DEFAULT_FAQ: FaqItem[] = [
  {
    question: "Berapa pemain yang bisa bermain sekaligus?",
    answer:
      "BAREN dimainkan 4 orang dalam dua tim, masing-masing berisi dua pemain, pada satu perangkat yang sama (shared screen co-op).",
  },
  {
    question: "Kapan BAREN dirilis?",
    answer:
      "BAREN dijadwalkan hadir segera di Steam! Tambahkan ke Wishlist sekarang untuk menerima kabar rilis dan akses uji coba pertama.",
  },
  {
    question: "Di platform apa BAREN tersedia?",
    answer:
      "Pada rilis perdana, BAREN hadir di PC melalui Steam dengan dukungan gamepad/controller serta keyboard lokal co-op.",
  },
  {
    question: "Apakah BAREN bisa dimainkan online?",
    answer:
      "Fokus utama kami saat ini adalah pesta main bersama satu layar (local multiplayer), namun kamu juga bisa menggunakan Steam Remote Play Together untuk main bareng teman secara online!",
  },
];

export function FaqAccordion({
  eyebrow,
  title,
  items = [],
  hideHeader = false,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useScrollReveal<HTMLElement>();

  const resolvedTitle = title?.trim() || "Pertanyaan yang sering muncul";
  const resolvedEyebrow = eyebrow?.trim() || "FAQ";
  const displayItems = items.length > 0 ? items : DEFAULT_FAQ;

  const listContent = (
    <div className="mx-auto flex max-w-3xl flex-col gap-3.5 sm:gap-4">
      {displayItems.map((f, i) => {
        const open = openIndex === i;
        return (
          <div
            key={f.question}
            className="overflow-hidden rounded-2xl border-2 border-[#2f180a]/12 bg-[#faf6ee] shadow-sm transition-all duration-200"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              aria-controls={`faq-panel-${i}`}
              id={`faq-trigger-${i}`}
              className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[#f2eadc]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b] sm:p-6"
            >
              <span className="text-base font-black tracking-tight text-[#2f180a] sm:text-lg">
                {f.question}
              </span>
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                  open
                    ? "rotate-180 bg-[#c83820] text-white"
                    : "border border-[#2f180a]/15 bg-[#f2eadc] text-[#2f180a]"
                }`}
              >
                <ChevronDown className="h-4 w-4 stroke-[2.5]" />
              </div>
            </button>

            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-trigger-${i}`}
              className={`grid transition-all duration-300 ${
                open
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[#2f180a]/8 px-5 pt-1 pb-6 text-sm leading-relaxed text-[#542d14] sm:px-6 sm:text-base">
                  {f.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  if (hideHeader) {
    return listContent;
  }

  return (
    <section
      ref={ref}
      id="faq"
      className="scroll-reveal relative w-full overflow-hidden bg-[#f2eadc] py-16 text-[#2f180a] sm:py-24"
    >
      <div className="container-baren">
        <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
          <span className="pill-eyebrow">
            <HelpCircle className="h-3.5 w-3.5" /> {resolvedEyebrow}
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#2f180a] sm:text-4xl lg:text-5xl">
            {resolvedTitle}
          </h2>
        </div>

        {listContent}
      </div>
    </section>
  );
}
