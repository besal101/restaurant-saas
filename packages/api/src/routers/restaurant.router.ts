import { router } from "../index";
import { protectedProcedure } from "../index";
import { restaurantService } from "../services/restaurant.service";
import {
  createRestaurantSchema,
  updateRestaurantSchema,
  restaurantIdSchema,
  listRestaurantsSchema,
} from "../schemas/restaurant.schema";

export const restaurantRouter = router({
  /**
   * Create a new restaurant
   */
  create: protectedProcedure
    .input(createRestaurantSchema)
    .mutation(async ({ ctx, input }) => {
      return restaurantService.create(input, ctx.userId);
    }),

  /**
   * Get restaurant by ID
   */
  getById: protectedProcedure
    .input(restaurantIdSchema)
    .query(async ({ ctx, input }) => {
      return restaurantService.getById(input, ctx.userId);
    }),

  /**
   * List restaurants with pagination and filters
   */
  list: protectedProcedure
    .input(listRestaurantsSchema)
    .query(async ({ ctx, input }) => {
      return restaurantService.list(input, ctx.userId);
    }),

  /**
   * Update restaurant
   */
  update: protectedProcedure
    .input(restaurantIdSchema.merge(updateRestaurantSchema))
    .mutation(async ({ ctx, input }) => {
      return restaurantService.update(input, ctx.userId);
    }),

  /**
   * Delete restaurant
   */
  delete: protectedProcedure
    .input(restaurantIdSchema)
    .mutation(async ({ ctx, input }) => {
      await restaurantService.delete(input, ctx.userId);
      return { success: true };
    }),

  /**
   * Toggle restaurant active status
   */
  toggleActive: protectedProcedure
    .input(restaurantIdSchema)
    .mutation(async ({ ctx, input }) => {
      return restaurantService.toggleActive(input, ctx.userId);
    }),
});
