import {
  mysqlTable,
  char,
  varchar,
  mysqlEnum,
  timestamp,
  json,
  int,
  decimal,
  index,
  bigint,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: char({ length: 36 })
    .primaryKey()
    .$default(() => crypto.randomUUID()),

  name: varchar({ length: 255 }).notNull(),

  email: varchar({ length: 255 }).notNull().unique(),

  phone: varchar({ length: 20 }),

  password: varchar({ length: 255 }).notNull(),

  role: mysqlEnum(["ADMIN", "USER"]).default("USER").notNull(),

  createdAt: timestamp().defaultNow().notNull(),

  updatedAt: timestamp().defaultNow().onUpdateNow().notNull(),
});

export const webinars = mysqlTable(
  "webinars",
  {
    id: char({ length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),

    title: varchar({ length: 200 }).notNull(),

    slug: varchar({ length: 200 }).notNull().unique(),

    seoTitle: varchar("seo_title", {
      length: 255,
    }),

    seoDescription: varchar("seo_description", {
      length: 500,
    }),

    seoKeywords: json("seo_keywords"),

    image: json("image"),

    status: mysqlEnum(["DRAFT", "PUBLISHED", "COMPLETED", "ARCHIVED"])
      .default("DRAFT")
      .notNull(),

    price: decimal({ precision: 10, scale: 2 }).default("0.00").notNull(),

    currency: varchar({ length: 3 }).default("INR").notNull(),

    seatLimit: int("seat_limit"),

    startAt: timestamp("start_at").notNull(),

    durationMinutes: int("duration_minutes").notNull(),

    timezone: varchar({ length: 50 }).default("Asia/Kolkata").notNull(),

    streamingPlatform: varchar("streaming_platform", { length: 50 }),

    meetingUrl: varchar("meeting_url", { length: 1000 }),

    content: json().notNull(),

    createdBy: char("created_by", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => [
    index("webinars_status_idx").on(table.status),
    index("webinars_start_at_idx").on(table.startAt),
    index("webinars_created_by_idx").on(table.createdBy),
  ],
);
