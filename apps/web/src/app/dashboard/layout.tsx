import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { authClient } from "@/lib/auth-client";
import DashboardLayoutWrapper from "@/components/dashboard-layout";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sessionResult = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
      throw: false,
    },
  });

  const session = sessionResult.data;

  if (!session?.user) {
    redirect("/login");
  }

  return <DashboardLayoutWrapper>{children}</DashboardLayoutWrapper>;
}
