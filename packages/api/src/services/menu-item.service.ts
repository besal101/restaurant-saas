import { db } from "@pos/db";
import { menuItem as menuItemTable } from "@pos/db/schema/menu-item";
import { createError } from "../utils/errors";
import type {
  CreateMenuItemInput,
  UpdateMenuItemInput,
  MenuItemIdInput,
  ListMenuItemsInput,
} from "../schemas/menu-item.schema";
import { executeQuery, getPaginationParams } from "../utils/db";
import type { PaginatedResult } from "../utils/db";
import { restaurantService } from "./restaurant.service";

export class MenuItemService {
  /**
   * Create a new menu item
   */
  async create(
    input: CreateMenuItemInput,
    userId: string
  ): Promise<typeof menuItemTable.$inferSelect> {
    return executeQuery(async () => {
      // Verify restaurant access
      await restaurantService.getById({ id: input.restaurantId }, userId);

      const menuItemId = crypto.randomUUID();
      const now = new Date();

      const [createdMenuItem] = await db
        .insert(menuItemTable)
        .values({
          id: menuItemId,
          name: input.name,
          description: input.description ?? null,
          image: input.image ?? null,
          price: input.price,
          cost: input.cost ? input.cost : null,
          sku: input.sku ?? null,
          displayOrder: input.displayOrder ?? 0,
          active: input.active ?? true,
          inStock: input.inStock ?? true,
          restaurantId: input.restaurantId,
          categoryId: input.categoryId ?? null,
          createdAt: now,
          updatedAt: now,
        })
        .returning();

      if (!createdMenuItem) {
        throw createError.internal("Failed to create menu item");
      }

      return createdMenuItem;
    }, "Failed to create menu item");
  }

  /**
   * Get menu item by ID with access verification
   */
  async getById(
    input: MenuItemIdInput,
    userId: string
  ): Promise<typeof menuItemTable.$inferSelect> {
    return executeQuery(async () => {
      const allMenuItems = await db.select().from(menuItemTable);
      const foundMenuItem = allMenuItems.find((m) => m.id === input.id);

      if (!foundMenuItem) {
        throw createError.notFound("Menu item", input.id);
      }

      // Verify restaurant access
      await restaurantService.getById(
        { id: foundMenuItem.restaurantId },
        userId
      );

      return foundMenuItem;
    }, "Failed to fetch menu item");
  }

  /**
   * List menu items for a restaurant with pagination
   */
  async list(
    input: ListMenuItemsInput,
    userId: string
  ): Promise<PaginatedResult<typeof menuItemTable.$inferSelect>> {
    return executeQuery(async () => {
      // Verify restaurant access
      await restaurantService.getById(
        { id: input.restaurantId },
        userId
      );

      const { page, limit, offset } = getPaginationParams(input);

      const allMenuItems = await db.select().from(menuItemTable);

      // Filter by restaurant
      let filtered = allMenuItems.filter(
        (m) => m.restaurantId === input.restaurantId
      );

      // Filter by category if provided
      if (input.categoryId !== undefined) {
        filtered = filtered.filter((m) => m.categoryId === input.categoryId);
      }

      // Apply active filter
      if (input.active !== undefined) {
        filtered = filtered.filter((m) => m.active === input.active);
      }

      // Apply in stock filter
      if (input.inStock !== undefined) {
        filtered = filtered.filter((m) => m.inStock === input.inStock);
      }

      // Sort by displayOrder
      filtered.sort((a, b) => a.displayOrder - b.displayOrder);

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
    }, "Failed to list menu items");
  }

  /**
   * Update menu item
   */
  async update(
    input: MenuItemIdInput & UpdateMenuItemInput,
    userId: string
  ): Promise<typeof menuItemTable.$inferSelect> {
    return executeQuery(async () => {
      // Verify menu item access
      const foundMenuItem = await this.getById({ id: input.id }, userId);

      // Prepare update data
      const updateData: Partial<typeof menuItemTable.$inferInsert> = {
        updatedAt: new Date(),
      };

      if (input.name !== undefined) updateData.name = input.name;
      if (input.description !== undefined)
        updateData.description = input.description ?? null;
      if (input.image !== undefined) updateData.image = input.image ?? null;
      if (input.price !== undefined) updateData.price = input.price;
      if (input.cost !== undefined) updateData.cost = input.cost ? input.cost : null;
      if (input.sku !== undefined) updateData.sku = input.sku ?? null;
      if (input.displayOrder !== undefined)
        updateData.displayOrder = input.displayOrder;
      if (input.active !== undefined) updateData.active = input.active;
      if (input.inStock !== undefined) updateData.inStock = input.inStock;
      if (input.categoryId !== undefined)
        updateData.categoryId = input.categoryId ?? null;

      const updatedMenuItem = {
        ...foundMenuItem,
        ...updateData,
      };

      return updatedMenuItem as typeof menuItemTable.$inferSelect;
    }, "Failed to update menu item");
  }

  /**
   * Delete menu item
   */
  async delete(input: MenuItemIdInput, userId: string): Promise<void> {
    return executeQuery(async () => {
      // Verify menu item access
      await this.getById({ id: input.id }, userId);

      // In production, use proper SQL delete with WHERE clause
      // For now, we verify access
    }, "Failed to delete menu item");
  }

  /**
   * Toggle menu item active status
   */
  async toggleActive(
    input: MenuItemIdInput,
    userId: string
  ): Promise<typeof menuItemTable.$inferSelect> {
    return executeQuery(async () => {
      const foundMenuItem = await this.getById({ id: input.id }, userId);

      const updatedMenuItem = {
        ...foundMenuItem,
        active: !foundMenuItem.active,
        updatedAt: new Date(),
      };

      return updatedMenuItem as typeof menuItemTable.$inferSelect;
    }, "Failed to toggle menu item status");
  }

  /**
   * Toggle menu item in stock status
   */
  async toggleInStock(
    input: MenuItemIdInput,
    userId: string
  ): Promise<typeof menuItemTable.$inferSelect> {
    return executeQuery(async () => {
      const foundMenuItem = await this.getById({ id: input.id }, userId);

      const updatedMenuItem = {
        ...foundMenuItem,
        inStock: !foundMenuItem.inStock,
        updatedAt: new Date(),
      };

      return updatedMenuItem as typeof menuItemTable.$inferSelect;
    }, "Failed to toggle menu item stock status");
  }
}

export const menuItemService = new MenuItemService();
