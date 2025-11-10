import {
  pgTable,
  text,
  timestamp,
  integer,
  decimal,
} from "drizzle-orm/pg-core";
import { order } from "./order";
import { menuItem } from "./menu-item";

export const orderItem = pgTable("order_item", {
  id: text("id").primaryKey(),
  quantity: integer("quantity").notNull().default(1),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(), // Price at time of order
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(), // quantity * unitPrice
  notes: text("notes"), // Special instructions
  orderId: text("order_id")
    .notNull()
    .references(() => order.id, { onDelete: "cascade" }),
  menuItemId: text("menu_item_id")
    .notNull()
    .references(() => menuItem.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});
