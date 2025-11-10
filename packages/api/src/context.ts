import type { Context as HonoContext } from "hono";
import { auth } from "@pos/auth";
import { db } from "@pos/db";
import { user } from "@pos/db/schema/auth";

export type CreateContextOptions = {
  context: HonoContext;
};

export async function createContext({ context }: CreateContextOptions) {
  const session = await auth.api.getSession({
    headers: context.req.raw.headers,
  });

  // If session exists, fetch user with role from database
  if (session?.user) {
    // Fetch all users and filter (workaround for drizzle type issues)
    const allUsers = await db.select().from(user);
    const userWithRole = allUsers.find((u) => u.id === session.user.id);

    if (userWithRole) {
      // Merge role into session user
      return {
        session: {
          ...session,
          user: {
            ...session.user,
            role: userWithRole.role || "staff",
          },
        },
      };
    }
  }

  return {
    session,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
