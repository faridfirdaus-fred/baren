"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageSquare, Send } from "lucide-react";

import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { joinWishlistAction } from "@/components/site/actions";

type Comment = {
  id: number;
  body: string;
  userName: string;
  userPhotoUrl: string | null;
  createdAt: string;
};

type Props = {
  initialComments: Comment[];
  userSession: {
    id: string;
    name: string | null;
    image: string | null;
  } | null;
  title?: string | null;
  loginPrompt?: string | null;
  emptyMessage?: string | null;
  submitLabel?: string | null;
  submitError?: string | null;
};

const AVATAR_COLORS = [
  "bg-[#c83820] text-white",
  "bg-[#10b981] text-white",
  "bg-[#2563eb] text-white",
  "bg-[#d97706] text-white",
];

export function CommentsSection({
  initialComments,
  userSession,
  title,
  loginPrompt,
  emptyMessage,
  submitLabel,
  submitError,
}: Props) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const ref = useScrollReveal<HTMLElement>();

  const resolvedTitle = title?.trim() || "Bagaimana pendapatmu?";
  const resolvedSubmitLabel = submitLabel || "Kirim";
  const resolvedSubmitError = submitError || "Gagal mengirim komentar";
  const resolvedLoginPrompt =
    loginPrompt || "Masuk dengan Google untuk berkomentar";
  const resolvedEmptyMessage =
    emptyMessage ||
    "Belum ada komentar. Jadilah yang pertama memberikan masukan!";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userSession) {
      setError(resolvedLoginPrompt);
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body }),
      });

      if (!res.ok) {
        const data = (await res.json()) as {
          error?: string | { message?: string };
        };
        const msg =
          typeof data.error === "string"
            ? data.error
            : data.error?.message || resolvedSubmitError;
        throw new Error(msg);
      }

      const { comment } = (await res.json()) as { comment: Comment };
      setComments([comment, ...comments]);
      setBody("");
    } catch (err) {
      setError(err instanceof Error ? err.message : resolvedSubmitError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={ref}
      id="komentar"
      className="scroll-reveal relative w-full overflow-hidden bg-[#f2eadc] py-16 text-[#2f180a] sm:py-24"
    >
      <div className="container-baren">
        <div className="mb-12 flex flex-col items-center gap-3 text-center sm:mb-16">
          <span className="pill-eyebrow">
            <MessageSquare className="h-3.5 w-3.5" /> KOMENTAR
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#2f180a] sm:text-4xl lg:text-5xl">
            {resolvedTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Form Tinggalkan Komentar */}
          <div className="flex flex-col lg:col-span-5">
            <div className="rounded-3xl border-2 border-[#2f180a]/12 bg-[#faf6ee] p-6 shadow-sm sm:p-8">
              <h3 className="mb-4 text-xl font-black text-[#2f180a]">
                Tinggalkan komentar
              </h3>

              {userSession ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 border-b border-[#2f180a]/10 pb-2">
                    {userSession.image ? (
                      <Image
                        src={userSession.image}
                        width={36}
                        height={36}
                        className="h-9 w-9 rounded-full border border-[#2f180a]/20 object-cover"
                        alt={userSession.name ?? "User"}
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c83820] text-sm font-bold text-white">
                        {(userSession.name || "U")[0]?.toUpperCase()}
                      </div>
                    )}
                    <span className="text-sm font-bold text-[#2f180a]">
                      {userSession.name}
                    </span>
                  </div>

                  <div className="relative">
                    <label htmlFor="comment-textarea" className="sr-only">
                      Tulis komentar Anda
                    </label>
                    <textarea
                      id="comment-textarea"
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      placeholder="Tulis pendapat atau masukanmu untuk game BAREN..."
                      className="w-full resize-none rounded-2xl border-2 border-[#2f180a]/12 bg-[#f2eadc]/50 p-4 text-sm text-[#2f180a] transition-all placeholder:text-[#8c7b6d] focus:border-[#f59e0b] focus:bg-[#faf6ee] focus:outline-none"
                      rows={4}
                      maxLength={500}
                      disabled={submitting}
                      aria-describedby="char-count"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span
                      id="char-count"
                      className="text-xs font-bold text-[#8c7b6d]"
                    >
                      Maks. 500 karakter ({body.length}/500)
                    </span>
                    <button
                      type="submit"
                      disabled={submitting || !body.trim()}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c83820] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#a72d18] disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>
                        {submitting ? "Mengirim..." : resolvedSubmitLabel}
                      </span>
                    </button>
                  </div>
                  {error && (
                    <p className="mt-1 text-xs font-bold text-[#c83820]">
                      {error}
                    </p>
                  )}
                </form>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="relative">
                    <textarea
                      placeholder="Tulis pendapat atau masukanmu untuk game BAREN..."
                      disabled
                      className="w-full resize-none rounded-2xl border-2 border-[#2f180a]/10 bg-[#f2eadc]/40 p-4 text-sm text-[#8c7b6d] opacity-80 placeholder:text-[#8c7b6d]/70"
                      rows={3}
                    />
                  </div>
                  <div className="flex flex-col gap-2 pt-2">
                    <form action={joinWishlistAction}>
                      <button
                        type="submit"
                        className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-[#2f180a]/20 bg-[#faf6ee] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#2f180a] shadow-sm transition-all hover:border-[#c83820] hover:shadow"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24">
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                          />
                        </svg>
                        <span>{resolvedLoginPrompt}</span>
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Kolom Kanan: Stream Komentar */}
          <div className="lg:col-span-7">
            {comments.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed border-[#2f180a]/15 bg-[#faf6ee] p-8 text-center">
                <p className="text-sm font-bold text-[#8c7b6d]">
                  {resolvedEmptyMessage}
                </p>
              </div>
            ) : (
              <div
                tabIndex={0}
                aria-label="Daftar komentar komunitas"
                className="flex max-h-[36rem] flex-col gap-3.5 overflow-y-auto overscroll-contain pr-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b] sm:gap-4 sm:pr-2"
              >
                {comments.map((comment, index) => {
                  const avatarColor =
                    AVATAR_COLORS[index % AVATAR_COLORS.length];
                  return (
                    <div
                      key={comment.id}
                      className="flex shrink-0 gap-4 rounded-2xl border-2 border-[#2f180a]/12 bg-[#faf6ee] p-5 shadow-sm transition-shadow hover:shadow-md"
                    >
                      {comment.userPhotoUrl ? (
                        <Image
                          src={comment.userPhotoUrl}
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-full border-2 border-[#2f180a]/15 object-cover"
                          alt={comment.userName}
                        />
                      ) : (
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-black shadow-sm ${avatarColor}`}
                        >
                          {(comment.userName || "P")[0]?.toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <span className="text-sm font-black text-[#2f180a]">
                            {comment.userName}
                          </span>
                          <span className="text-xs font-bold text-[#8c7b6d]">
                            •{" "}
                            {new Date(comment.createdAt).toLocaleDateString(
                              "id-ID",
                              {
                                day: "numeric",
                                month: "short",
                              },
                            )}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed break-words whitespace-pre-wrap text-[#542d14]">
                          {comment.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
