import { TRPCError } from "@trpc/server";
import { t } from "../index";

/**
 * Middleware to ensure user is authenticated
 */
export const requireAuth = t.middleware(({ ctx, next }) => {
  if (!ctx.session?.user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Authentication required",
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.session.user,
      userId: ctx.session.user.id,
    },
  });
});

/**
 * Create a procedure that requires authentication
 */
export const authenticatedProcedure = t.procedure.use(requireAuth);
