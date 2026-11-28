import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import ThemeToggle from "@/components/theme/ThemeToggle";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

export const metadata = { title: "My PetSquare — Dashboard" };

async function signOut() {
  "use server";
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Middleware already redirects to /auth/sign-in when Supabase isn't
  // configured — this is just a defensive fallback.
  if (!isSupabaseConfigured) redirect("/auth/sign-in?next=/dashboard");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/sign-in?next=/dashboard");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const { data: adminAccess } = await supabase.from("admin_access").select("status").eq("user_id", user.id).eq("status", "active").maybeSingle();

  return (
    <div className="flex min-h-screen flex-col bg-paper lg:flex-row">
      <DashboardSidebar
        name={profile?.full_name || user.email?.split("@")[0] || "Pet Owner"}
        email={user.email ?? ""}
        isAdmin={!!adminAccess}
      />
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-end gap-4 border-b border-paper-dim bg-surface px-5 py-3">
          <ThemeToggle compact />
          <form action={signOut}><button className="rounded-xl border border-paper-dim px-3 py-2 text-sm font-semibold text-navy">Sign out</button></form>
        </header>
        <main className="p-4 pb-20 sm:p-6 sm:pb-20 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
