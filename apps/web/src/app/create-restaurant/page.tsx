import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { authClient } from "@/lib/auth-client";
import CreateRestaurantPageClient from "./create-restaurant-page-client";

export default async function CreateRestaurantPage() {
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

  return <CreateRestaurantPageClient session={session} />;
}
