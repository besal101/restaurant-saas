import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { authClient } from "@/lib/auth-client";

export default async function Home() {
  const sessionResult = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
      throw: false,
    },
  });

  const session = sessionResult.data;

  if (session?.user) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}
