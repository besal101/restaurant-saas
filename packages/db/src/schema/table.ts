import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
} from "drizzle-orm/pg-core";
import { restaurant } from "./restaurant";

export const table = pgTable("table", {
  id: text("id").primaryKey(),
  number: text("number").notNull(), // Table number/identifier
  capacity: integer("capacity").notNull(), // Number of seats
  status: text("status").notNull().default("available"), // available, occupied, reserved, cleaning
  active: boolean("active").notNull().default(true),
  restaurantId: text("restaurant_id")
    .notNull()
    .references(() => restaurant.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});
