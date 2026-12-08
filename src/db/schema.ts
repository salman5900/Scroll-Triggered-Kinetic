import {
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const reservations = pgTable(
  "reservations",
  {
    id: serial("id").primaryKey(),
    allocationCode: varchar("allocation_code", { length: 32 })
      .notNull()
      .unique(),
    silhouetteCode: varchar("silhouette_code", { length: 32 }).notNull(),
    silhouetteName: text("silhouette_name").notNull(),
    colorwayName: text("colorway_name").notNull(),
    size: varchar("size", { length: 16 }).notNull(),
    priceCents: integer("price_cents").notNull(),
    status: varchar("status", { length: 24 }).notNull().default("reserved"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("reservations_silhouette_code_idx").on(table.silhouetteCode),
    index("reservations_created_at_idx").on(table.createdAt),
  ],
);

export type ReservationRecord = typeof reservations.$inferSelect;
export type NewReservationRecord = typeof reservations.$inferInsert;
