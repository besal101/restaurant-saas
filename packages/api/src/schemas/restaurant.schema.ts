import { z } from "zod";

/**
 * Base restaurant schema
 */
export const restaurantBaseSchema = z.object({
  name: z.string().min(1, "Restaurant name is required").max(255),
  description: z.string().max(1000).optional(),
  address: z.string().max(255).optional(),
  city: z.string().max(100).optional(),
  state: z.string().max(100).optional(),
  zipCode: z.string().max(20).optional(),
  country: z.string().max(100).optional(),
  phone: z.string().max(20).optional(),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
});

/**
 * Create restaurant input schema
 */
export const createRestaurantSchema = restaurantBaseSchema;

/**
 * Update restaurant input schema (all fields optional)
 */
export const updateRestaurantSchema = restaurantBaseSchema.partial();

/**
 * Restaurant ID parameter schema
 */
export const restaurantIdSchema = z.object({
  id: z.string().uuid("Invalid restaurant ID"),
});

/**
 * List restaurants query schema
 */
export const listRestaurantsSchema = z.object({
  page: z.number().int().positive().optional().default(1),
  limit: z.number().int().positive().max(100).optional().default(10),
  search: z.string().optional(),
  active: z.boolean().optional(),
});

/**
 * Form schema for restaurant creation (allows empty strings for optional fields)
 * This matches the form structure where all fields are strings, but empty strings
 * are treated as undefined for the API
 */
export const createRestaurantFormSchema = z.object({
  name: z.string().min(1, "Restaurant name is required").max(255),
  description: z.string().max(1000),
  address: z.string().max(255),
  city: z.string().max(100),
  state: z.string().max(100),
  zipCode: z.string().max(20),
  country: z.string().max(100),
  phone: z.string().max(20),
  email: z.string().email("Invalid email address").or(z.literal("")),
  website: z.string().url("Invalid URL").or(z.literal("")),
});

export type CreateRestaurantInput = z.infer<typeof createRestaurantSchema>;
export type UpdateRestaurantInput = z.infer<typeof updateRestaurantSchema>;
export type RestaurantIdInput = z.infer<typeof restaurantIdSchema>;
export type ListRestaurantsInput = z.infer<typeof listRestaurantsSchema>;
export type CreateRestaurantFormInput = z.infer<
  typeof createRestaurantFormSchema
>;
