import { publicProcedure, protectedProcedure, router } from "../index";
import { restaurantRouter } from "./restaurant.router";
import { categoryRouter } from "./category.router";
import { menuItemRouter } from "./menu-item.router";
import { restaurantService } from "../services/restaurant.service";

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
      user: {
        ...ctx.user,
        role: (ctx.user as any).role || "staff", // Ensure role is included
      },
    };
  }),

  /**
   * Check if user has restaurants (for dashboard access)
   */
  hasRestaurant: protectedProcedure.query(async ({ ctx }) => {
    const restaurants = await restaurantService.list(
      { page: 1, limit: 1 },
      ctx.userId
    );
    return {
      hasRestaurant: restaurants.data.length > 0,
      count: restaurants.pagination.total,
    };
  }),

  /**
   * Restaurant management routes
   */
  restaurant: restaurantRouter,

  /**
   * Category management routes
   */
  category: categoryRouter,

  /**
   * Menu item management routes
   */
  menuItem: menuItemRouter,
});

export type AppRouter = typeof appRouter;
