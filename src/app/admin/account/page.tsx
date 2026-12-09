import { redirect } from "next/navigation";

import { auth, signOut } from "@/auth";
import { AdminAccountForm } from "@/components/admin/account-form";
import { adminButtonClass } from "@/components/admin/button-styles";

export const dynamic = "force-dynamic";

export default async function AdminAccountPage() {
  let session = null;
  try {
    session = await auth();
  } catch {
    redirect("/admin/login");
  }
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session?.user) redirect("/admin/login");
  if (role !== "admin") redirect("/admin/login?error=AksesDitolak");

  const email = (session.user as { email?: string }).email ?? "";

  return (
    <section className="space-y-8">
      <header className="border-b border-zinc-200 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
          Pengaturan Akun
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Kelola nama tampilan, alamat email, dan kata sandi administrator
          {email ? ` (${email})` : ""}.
        </p>
      </header>

      <AdminAccountForm name={session.user.name ?? ""} email={email} />

      <div className="border-t border-zinc-200 pt-6">
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/login" });
          }}
        >
          <button type="submit" className={adminButtonClass("secondary", "md")}>
            Keluar dari Sesi
          </button>
        </form>
      </div>
    </section>
  );
}
