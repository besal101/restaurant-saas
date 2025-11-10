import { decimal, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { restaurant } from "./restaurant";

export const inventory = pgTable("inventory", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  sku: text("sku"), // Stock keeping unit
  unit: text("unit").notNull().default("piece"), // piece, kg, liter, etc.
  quantity: decimal("quantity", { precision: 10, scale: 2 })
    .notNull()
    .default("0"),
  minimumQuantity: decimal("minimum_quantity", { precision: 10, scale: 2 })
    .notNull()
    .default("0"), // Reorder threshold
  unitCost: decimal("unit_cost", { precision: 10, scale: 2 }),
  supplier: text("supplier"),
  restaurantId: text("restaurant_id")
    .notNull()
    .references(() => restaurant.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});
