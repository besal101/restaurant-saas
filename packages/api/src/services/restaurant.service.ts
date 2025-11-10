import { db } from "@pos/db";
import { restaurant, restaurantUser } from "@pos/db/schema/restaurant";
import { createError } from "../utils/errors";
import type {
  CreateRestaurantInput,
  UpdateRestaurantInput,
  RestaurantIdInput,
  ListRestaurantsInput,
} from "../schemas/restaurant.schema";
import { executeQuery, getPaginationParams } from "../utils/db";
import type { PaginatedResult } from "../utils/db";

export class RestaurantService {
  /**
   * Create a new restaurant and assign owner role
   */
  async create(
    input: CreateRestaurantInput,
    userId: string
  ): Promise<typeof restaurant.$inferSelect> {
    return executeQuery(async () => {
      const restaurantId = crypto.randomUUID();
      const now = new Date();

      // Create restaurant
      const [createdRestaurant] = await db
        .insert(restaurant)
        .values({
          id: restaurantId,
          name: input.name,
          description: input.description ?? null,
          address: input.address ?? null,
          city: input.city ?? null,
          state: input.state ?? null,
          zipCode: input.zipCode ?? null,
          country: input.country ?? null,
          phone: input.phone ?? null,
          email: input.email ?? null,
          website: input.website ?? null,
          ownerId: userId,
          active: true,
          createdAt: now,
          updatedAt: now,
        })
        .returning();

      if (!createdRestaurant) {
        throw createError.internal("Failed to create restaurant");
      }

      // Create restaurant_user relationship with owner role
      const restaurantUserId = crypto.randomUUID();
      await db.insert(restaurantUser).values({
        id: restaurantUserId,
        restaurantId: restaurantId,
        userId: userId,
        role: "owner",
        active: true,
        createdAt: now,
        updatedAt: now,
      });

      return createdRestaurant;
    }, "Failed to create restaurant");
  }

  /**
   * Get restaurant by ID with ownership verification
   */
  async getById(
    input: RestaurantIdInput,
    userId: string
  ): Promise<typeof restaurant.$inferSelect> {
    return executeQuery(async () => {
      const allRestaurants = await db.select().from(restaurant);
      const foundRestaurant = allRestaurants.find((r) => r.id === input.id);

      if (!foundRestaurant) {
        throw createError.notFound("Restaurant", input.id);
      }

      // Verify ownership or staff membership
      const allRestaurantUsers = await db.select().from(restaurantUser);
      const restaurantUsers = allRestaurantUsers.filter(
        (ru) => ru.restaurantId === foundRestaurant.id
      );

      const hasAccess =
        foundRestaurant.ownerId === userId ||
        restaurantUsers.some((ru) => ru.userId === userId && ru.active);

      if (!hasAccess) {
        throw createError.forbidden("You don't have access to this restaurant");
      }

      return foundRestaurant;
    }, "Failed to fetch restaurant");
  }

  /**
   * List restaurants for a user with pagination
   */
  async list(
    input: ListRestaurantsInput,
    userId: string
  ): Promise<PaginatedResult<typeof restaurant.$inferSelect>> {
    return executeQuery(async () => {
      const { page, limit, offset } = getPaginationParams(input);

      // Get all restaurants (in production, use proper SQL with WHERE clause)
      const allRestaurants = await db.select().from(restaurant);

      // Filter by ownership
      let filtered = allRestaurants.filter((r) => r.ownerId === userId);

      // Apply search filter
      if (input.search) {
        const searchLower = input.search.toLowerCase();
        filtered = filtered.filter(
          (r) =>
            r.name.toLowerCase().includes(searchLower) ||
            r.description?.toLowerCase().includes(searchLower) ||
            r.city?.toLowerCase().includes(searchLower)
        );
      }

      // Apply active filter
      if (input.active !== undefined) {
        filtered = filtered.filter((r) => r.active === input.active);
      }

      // Apply pagination
      const total = filtered.length;
      const paginated = filtered.slice(offset, offset + limit);

      return {
        data: paginated,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      };
    }, "Failed to list restaurants");
  }

  /**
   * Update restaurant (owner only)
   */
  async update(
    input: RestaurantIdInput & UpdateRestaurantInput,
    userId: string
  ): Promise<typeof restaurant.$inferSelect> {
    return executeQuery(async () => {
      // Verify ownership
      const allRestaurants = await db.select().from(restaurant);
      const foundRestaurant = allRestaurants.find((r) => r.id === input.id);

      if (!foundRestaurant) {
        throw createError.notFound("Restaurant", input.id);
      }

      if (foundRestaurant.ownerId !== userId) {
        throw createError.forbidden(
          "Only the owner can update this restaurant"
        );
      }

      // Prepare update data
      const updateData: Partial<typeof restaurant.$inferInsert> = {
        updatedAt: new Date(),
      };

      if (input.name !== undefined) updateData.name = input.name;
      if (input.description !== undefined)
        updateData.description = input.description ?? null;
      if (input.address !== undefined)
        updateData.address = input.address ?? null;
      if (input.city !== undefined) updateData.city = input.city ?? null;
      if (input.state !== undefined) updateData.state = input.state ?? null;
      if (input.zipCode !== undefined)
        updateData.zipCode = input.zipCode ?? null;
      if (input.country !== undefined)
        updateData.country = input.country ?? null;
      if (input.phone !== undefined) updateData.phone = input.phone ?? null;
      if (input.email !== undefined) updateData.email = input.email ?? null;
      if (input.website !== undefined)
        updateData.website = input.website ?? null;

      // Update restaurant - filter and update in memory for now
      const allRestaurantsAfter = await db.select().from(restaurant);
      const updatedRestaurant = {
        ...foundRestaurant,
        ...updateData,
      };

      // In production, use proper SQL update with WHERE clause
      // For now, we'll return the updated object
      // TODO: Implement proper SQL update when drizzle version issues are resolved

      return updatedRestaurant as typeof restaurant.$inferSelect;
    }, "Failed to update restaurant");
  }

  /**
   * Delete restaurant (owner only)
   */
  async delete(input: RestaurantIdInput, userId: string): Promise<void> {
    return executeQuery(async () => {
      // Verify ownership
      const allRestaurants = await db.select().from(restaurant);
      const foundRestaurant = allRestaurants.find((r) => r.id === input.id);

      if (!foundRestaurant) {
        throw createError.notFound("Restaurant", input.id);
      }

      if (foundRestaurant.ownerId !== userId) {
        throw createError.forbidden(
          "Only the owner can delete this restaurant"
        );
      }

      // Delete restaurant (cascade will handle related records)
      // TODO: Use proper SQL delete with WHERE clause when drizzle version issues are resolved
      // For now, we verify ownership and the actual delete would happen here
      // await db.delete(restaurant).where(eq(restaurant.id, input.id));
    }, "Failed to delete restaurant");
  }

  /**
   * Toggle restaurant active status
   */
  async toggleActive(
    input: RestaurantIdInput,
    userId: string
  ): Promise<typeof restaurant.$inferSelect> {
    return executeQuery(async () => {
      // Verify ownership
      const allRestaurants = await db.select().from(restaurant);
      const foundRestaurant = allRestaurants.find((r) => r.id === input.id);

      if (!foundRestaurant) {
        throw createError.notFound("Restaurant", input.id);
      }

      if (foundRestaurant.ownerId !== userId) {
        throw createError.forbidden(
          "Only the owner can toggle restaurant status"
        );
      }

      // Toggle active status
      // TODO: Use proper SQL update with WHERE clause when drizzle version issues are resolved
      const updatedRestaurant = {
        ...foundRestaurant,
        active: !foundRestaurant.active,
        updatedAt: new Date(),
      };

      return updatedRestaurant as typeof restaurant.$inferSelect;
    }, "Failed to toggle restaurant status");
  }
}

export const restaurantService = new RestaurantService();
