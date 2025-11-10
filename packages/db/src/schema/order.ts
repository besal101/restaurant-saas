import { decimal, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { restaurant } from "./restaurant";
import { table } from "./table";

export const order = pgTable("order", {
  id: text("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(), // Unique order identifier
  status: text("status").notNull().default("pending"), // pending, confirmed, preparing, ready, completed, cancelled
  type: text("type").notNull().default("dine_in"), // dine_in, takeout, delivery
  subtotal: decimal("subtotal", { precision: 10, scale: 2 })
    .notNull()
    .default("0"),
  tax: decimal("tax", { precision: 10, scale: 2 }).notNull().default("0"),
  discount: decimal("discount", { precision: 10, scale: 2 })
    .notNull()
    .default("0"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull().default("0"),
  customerName: text("customer_name"),
  customerPhone: text("customer_phone"),
  customerEmail: text("customer_email"),
  notes: text("notes"),
  restaurantId: text("restaurant_id")
    .notNull()
    .references(() => restaurant.id, { onDelete: "cascade" }),
  tableId: text("table_id").references(() => table.id, {
    onDelete: "set null",
  }), // Nullable for takeout/delivery
  waiterId: text("waiter_id").references(() => user.id, {
    onDelete: "set null",
  }), // Staff member handling the order
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  completedAt: timestamp("completed_at"),
});
