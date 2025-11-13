import { router } from "../index";
import { protectedProcedure } from "../index";
import { menuItemService } from "../services/menu-item.service";
import {
  createMenuItemSchema,
  updateMenuItemSchema,
  menuItemIdSchema,
  listMenuItemsSchema,
} from "../schemas/menu-item.schema";

export const menuItemRouter = router({
  /**
   * Create a new menu item
   */
  create: protectedProcedure
    .input(createMenuItemSchema)
    .mutation(async ({ ctx, input }) => {
      return menuItemService.create(input, ctx.userId);
    }),

  /**
   * Get menu item by ID
   */
  getById: protectedProcedure
    .input(menuItemIdSchema)
    .query(async ({ ctx, input }) => {
      return menuItemService.getById(input, ctx.userId);
    }),

  /**
   * List menu items with pagination and filters
   */
  list: protectedProcedure
    .input(listMenuItemsSchema)
    .query(async ({ ctx, input }) => {
      return menuItemService.list(input, ctx.userId);
    }),

  /**
   * Update menu item
   */
  update: protectedProcedure
    .input(menuItemIdSchema.merge(updateMenuItemSchema))
    .mutation(async ({ ctx, input }) => {
      return menuItemService.update(input, ctx.userId);
    }),

  /**
   * Delete menu item
   */
  delete: protectedProcedure
    .input(menuItemIdSchema)
    .mutation(async ({ ctx, input }) => {
      await menuItemService.delete(input, ctx.userId);
      return { success: true };
    }),

  /**
   * Toggle menu item active status
   */
  toggleActive: protectedProcedure
    .input(menuItemIdSchema)
    .mutation(async ({ ctx, input }) => {
      return menuItemService.toggleActive(input, ctx.userId);
    }),

  /**
   * Toggle menu item in stock status
   */
  toggleInStock: protectedProcedure
    .input(menuItemIdSchema)
    .mutation(async ({ ctx, input }) => {
      return menuItemService.toggleInStock(input, ctx.userId);
    }),
});
