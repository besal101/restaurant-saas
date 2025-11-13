import { z } from "zod";

/**
 * Base menu item schema
 */
export const menuItemBaseSchema = z.object({
  name: z.string().min(1, "Item name is required").max(255),
  description: z.string().max(1000).optional(),
  image: z.string().url().optional().or(z.literal("")),
  price: z.string().or(z.number()).transform((val) => {
    if (typeof val === "string") {
      const parsed = parseFloat(val);
      if (isNaN(parsed)) {
        throw new Error("Invalid price");
      }
      return parsed.toString();
    }
    return val.toString();
  }),
  cost: z.string().or(z.number()).optional().transform((val) => {
    if (!val) return undefined;
    if (typeof val === "string") {
      const parsed = parseFloat(val);
      if (isNaN(parsed)) {
        throw new Error("Invalid cost");
      }
      return parsed.toString();
    }
    return val.toString();
  }),
  sku: z.string().max(100).optional(),
  displayOrder: z.number().int().nonnegative().optional().default(0),
  active: z.boolean().optional().default(true),
  inStock: z.boolean().optional().default(true),
  categoryId: z.string().uuid().optional().or(z.literal("")).transform(val => val === "" ? undefined : val),
});

/**
 * Create menu item input schema
 */
export const createMenuItemSchema = menuItemBaseSchema.extend({
  restaurantId: z.string().uuid("Invalid restaurant ID"),
});

/**
 * Update menu item input schema (all fields optional)
 */
export const updateMenuItemSchema = menuItemBaseSchema.partial();

/**
 * Menu item ID parameter schema
 */
export const menuItemIdSchema = z.object({
  id: z.string().uuid("Invalid menu item ID"),
});

/**
 * List menu items query schema
 */
export const listMenuItemsSchema = z.object({
  restaurantId: z.string().uuid("Invalid restaurant ID"),
  categoryId: z.string().uuid().optional(),
  page: z.number().int().positive().optional().default(1),
  limit: z.number().int().positive().max(100).optional().default(50),
  active: z.boolean().optional(),
  inStock: z.boolean().optional(),
});

/**
 * Form schema for menu item creation
 */
export const createMenuItemFormSchema = z.object({
  name: z.string().min(1, "Item name is required").max(255),
  description: z.string().max(1000),
  image: z.string().url("Invalid URL").or(z.literal("")),
  price: z.string().or(z.number()),
  cost: z.string().or(z.number()).optional(),
  sku: z.string().max(100),
  displayOrder: z.number().int().nonnegative().optional().default(0),
  active: z.boolean().optional().default(true),
  inStock: z.boolean().optional().default(true),
  categoryId: z.string().uuid().optional().or(z.literal("")),
});

export type MenuItemBaseInput = z.infer<typeof menuItemBaseSchema>;
export type CreateMenuItemInput = z.infer<typeof createMenuItemSchema>;
export type UpdateMenuItemInput = z.infer<typeof updateMenuItemSchema>;
export type MenuItemIdInput = z.infer<typeof menuItemIdSchema>;
export type ListMenuItemsInput = z.infer<typeof listMenuItemsSchema>;
export type CreateMenuItemFormInput = z.infer<typeof createMenuItemFormSchema>;
