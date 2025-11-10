import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { authClient } from "@/lib/auth-client";
import { LoginPageClient } from "./login-page-client";

export default async function LoginPage() {
  const sessionResult = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
      throw: false,
    },
  });

  const session = sessionResult.data;

  if (session?.user) {
    redirect("/dashboard");
  }

  return <LoginPageClient />;
}
