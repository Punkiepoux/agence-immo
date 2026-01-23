export const dynamic = "force-dynamic";

import { AdminSidebar, AdminHeader } from "@/components/admin";
import { getUser } from "@/lib/supabase/server";
import { Toaster } from "@/components/ui/toaster";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="lg:pl-64">
        <AdminHeader user={user} />
        <main className="p-6 pt-20 lg:pt-6">{children}</main>
      </div>
      <Toaster />
    </div>
  );
}
