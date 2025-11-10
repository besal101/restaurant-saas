import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  decimal,
} from "drizzle-orm/pg-core";
import { restaurant } from "./restaurant";
import { category } from "./category";

export const menuItem = pgTable("menu_item", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  image: text("image"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  cost: decimal("cost", { precision: 10, scale: 2 }), // Cost for inventory/profit tracking
  sku: text("sku"), // Stock keeping unit
  displayOrder: integer("display_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
  inStock: boolean("in_stock").notNull().default(true),
  restaurantId: text("restaurant_id")
    .notNull()
    .references(() => restaurant.id, { onDelete: "cascade" }),
  categoryId: text("category_id").references(() => category.id, {
    onDelete: "set null",
  }),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});
