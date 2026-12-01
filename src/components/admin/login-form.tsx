"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Loader2, ShieldAlert } from "lucide-react";

import { adminLoginSchema, type AdminLoginInput } from "@/lib/auth-validation";
import { loginAdminAction } from "@/app/admin/login/actions";

const loginFieldBase =
  "w-full min-h-11 rounded-xl border border-[#2f180a]/15 bg-[#faf6ee]/45 py-2.5 text-sm text-[#2f180a] transition-all [color-scheme:light] placeholder:text-[#8c7b6d] hover:border-[#2f180a]/30 focus:border-[#c83820] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#c83820]/15 disabled:cursor-not-allowed disabled:opacity-60";

export function AdminLoginForm({
  accessDenied = false,
}: {
  accessDenied?: boolean;
}) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [dismissAccessDenied, setDismissAccessDenied] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginInput>({ resolver: zodResolver(adminLoginSchema) });

  async function onSubmit(values: AdminLoginInput) {
    setServerError(null);
    setDismissAccessDenied(true);
    const result = await loginAdminAction(values);
    // Pesan generik (FR-ADM-01): tidak menyebut kolom yang salah.
    if (!result.ok) {
      setServerError("Email atau kata sandi salah.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Formulir masuk admin"
      className="space-y-4"
    >
      {accessDenied && !dismissAccessDenied && !serverError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-[#2f180a]"
        >
          <ShieldAlert
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
            aria-hidden="true"
          />
          <div>
            <p className="font-bold text-amber-900">Akses Ditolak</p>
            <p className="mt-0.5 text-amber-800">
              Akun Anda tidak memiliki izin administrator. Silakan masuk
              menggunakan akun admin.
            </p>
          </div>
        </div>
      ) : null}

      {serverError ? (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-[#c83820]/30 bg-[#c83820]/10 p-3 text-xs font-semibold text-[#a72d18]"
        >
          <AlertCircle
            className="h-4 w-4 shrink-0 text-[#c83820]"
            aria-hidden="true"
          />
          <span>{serverError}</span>
        </div>
      ) : null}

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-xs font-bold text-[#2f180a]"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="admin@baren.game"
          {...register("email")}
          aria-invalid={Boolean(errors.email)}
          className={`${loginFieldBase} px-3.5`}
        />
        {errors.email ? (
          <p role="alert" className="mt-1.5 text-xs font-medium text-[#c83820]">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block text-xs font-bold text-[#2f180a]"
        >
          Kata sandi
        </label>
        <div className="relative flex items-center">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            {...register("password")}
            aria-invalid={Boolean(errors.password)}
            className={`${loginFieldBase} pr-11 pl-3.5`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={
              showPassword ? "Sembunyikan sandi" : "Perlihatkan sandi"
            }
            aria-pressed={showPassword}
            className="absolute right-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#8c7b6d] transition-colors hover:bg-[#faf6ee] hover:text-[#2f180a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c83820]"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        {errors.password ? (
          <p role="alert" className="mt-1.5 text-xs font-medium text-[#c83820]">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="mt-2 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c83820] px-6 py-3 text-sm font-black uppercase tracking-[0.08em] text-white shadow-md transition-all duration-150 hover:bg-[#a72d18] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c83820] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Memeriksa...</span>
          </>
        ) : (
          "Masuk"
        )}
      </button>
    </form>
  );
}
