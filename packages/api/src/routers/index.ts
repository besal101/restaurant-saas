import { publicProcedure, protectedProcedure, router } from "../index";
import { restaurantRouter } from "./restaurant.router";

/**
 * Main application router
 * All routes are organized by domain/resource
 */
export const appRouter = router({
  /**
   * Health check endpoint
   */
  health: publicProcedure.query(() => {
    return {
      status: "ok",
      timestamp: new Date().toISOString(),
    };
  }),

  /**
   * User profile endpoint
   */
  me: protectedProcedure.query(({ ctx }) => {
    return {
      user: ctx.user,
    };
  }),

  /**
   * Restaurant management routes
   */
  restaurant: restaurantRouter,
});

export type AppRouter = typeof appRouter;
