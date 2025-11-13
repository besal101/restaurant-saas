import { router } from "../index";
import { protectedProcedure } from "../index";
import { categoryService } from "../services/category.service";
import {
  createCategorySchema,
  updateCategorySchema,
  categoryIdSchema,
  listCategoriesSchema,
} from "../schemas/category.schema";

export const categoryRouter = router({
  /**
   * Create a new category
   */
  create: protectedProcedure
    .input(createCategorySchema)
    .mutation(async ({ ctx, input }) => {
      return categoryService.create(input, ctx.userId);
    }),

  /**
   * Get category by ID
   */
  getById: protectedProcedure
    .input(categoryIdSchema)
    .query(async ({ ctx, input }) => {
      return categoryService.getById(input, ctx.userId);
    }),

  /**
   * List categories with pagination and filters
   */
  list: protectedProcedure
    .input(listCategoriesSchema)
    .query(async ({ ctx, input }) => {
      return categoryService.list(input, ctx.userId);
    }),

  /**
   * Update category
   */
  update: protectedProcedure
    .input(categoryIdSchema.merge(updateCategorySchema))
    .mutation(async ({ ctx, input }) => {
      return categoryService.update(input, ctx.userId);
    }),

  /**
   * Delete category
   */
  delete: protectedProcedure
    .input(categoryIdSchema)
    .mutation(async ({ ctx, input }) => {
      await categoryService.delete(input, ctx.userId);
      return { success: true };
    }),

  /**
   * Toggle category active status
   */
  toggleActive: protectedProcedure
    .input(categoryIdSchema)
    .mutation(async ({ ctx, input }) => {
      return categoryService.toggleActive(input, ctx.userId);
    }),
});
