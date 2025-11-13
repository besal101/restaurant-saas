import { z } from "zod";

/**
 * Base category schema
 */
export const categoryBaseSchema = z.object({
  name: z.string().min(1, "Category name is required").max(255),
  description: z.string().max(1000).optional(),
  image: z.string().url().optional().or(z.literal("")),
  displayOrder: z.number().int().nonnegative().optional().default(0),
  active: z.boolean().optional().default(true),
});

/**
 * Create category input schema
 */
export const createCategorySchema = categoryBaseSchema.extend({
  restaurantId: z.string().uuid("Invalid restaurant ID"),
});

/**
 * Update category input schema (all fields optional)
 */
export const updateCategorySchema = categoryBaseSchema.partial();

/**
 * Category ID parameter schema
 */
export const categoryIdSchema = z.object({
  id: z.string().uuid("Invalid category ID"),
});

/**
 * List categories query schema
 */
export const listCategoriesSchema = z.object({
  restaurantId: z.string().uuid("Invalid restaurant ID"),
  page: z.number().int().positive().optional().default(1),
  limit: z.number().int().positive().max(100).optional().default(50),
  active: z.boolean().optional(),
});

/**
 * Form schema for category creation
 */
export const createCategoryFormSchema = z.object({
  name: z.string().min(1, "Category name is required").max(255),
  description: z.string().max(1000),
  image: z.string().url("Invalid URL").or(z.literal("")),
  displayOrder: z.number().int().nonnegative().optional().default(0),
  active: z.boolean().optional().default(true),
});

export type CategoryBaseInput = z.infer<typeof categoryBaseSchema>;
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type CategoryIdInput = z.infer<typeof categoryIdSchema>;
export type ListCategoriesInput = z.infer<typeof listCategoriesSchema>;
export type CreateCategoryFormInput = z.infer<typeof createCategoryFormSchema>;
