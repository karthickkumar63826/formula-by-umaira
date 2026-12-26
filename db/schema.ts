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
  text,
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

    timezone: varchar({ length: 50 }).default("Asia/Kolkata").notNull(),

    content: json().notNull().default({}),

    theme: varchar({ length: 20 }).default("DEFAULT").notNull(),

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

export const registrations = mysqlTable(
  "registrations",
  {
    id: char({ length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),

    webinarId: char("webinar_id", {
      length: 36,
    })
      .notNull()
      .references(() => webinars.id, {
        onDelete: "cascade",
      }),

    fullName: varchar("full_name", {
      length: 150,
    }).notNull(),

    mobileNumber: varchar("mobile_number", { length: 20 }).notNull(),

    email: varchar({ length: 255 }),

    deliveryAddress: text("delivery_address"),

    city: varchar({ length: 100 }),

    state: varchar({ length: 100 }),

    postalCode: varchar("postal_code", { length: 12 }),

    whatsappNumber: varchar("whatsapp_number", {
      length: 20,
    }).notNull(),

    experienceLevel: varchar("experience_level", {
      length: 100,
    }),

    goals: json("goals"),

    status: mysqlEnum("status", ["PENDING", "CONFIRMED", "CANCELLED"])
      .default("PENDING")
      .notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => [
    index("registrations_webinar_id_idx").on(table.webinarId),

    index("registrations_whatsapp_number_idx").on(table.whatsappNumber),

    index("registrations_status_idx").on(table.status),
  ],
);

export const enquiries = mysqlTable(
  "enquiries",
  {
    id: char({ length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),

    webinarId: char("webinar_id", { length: 36 }).references(
      () => webinars.id,
      { onDelete: "set null" },
    ),

    fullName: varchar("full_name", { length: 150 }).notNull(),

    whatsappNumber: varchar("whatsapp_number", { length: 20 }).notNull(),

    message: text("message").notNull(),

    source: varchar("source", { length: 100 }),

    status: mysqlEnum("status", ["NEW", "CONTACTED", "CLOSED"])
      .default("NEW")
      .notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => [
    index("enquiries_webinar_id_idx").on(table.webinarId),
    index("enquiries_status_idx").on(table.status),
    index("enquiries_whatsapp_number_idx").on(table.whatsappNumber),
  ],
);

export const contactEnquiries = mysqlTable(
  "contact_enquiries",
  {
    id: char({ length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),

    fullName: varchar("full_name", { length: 150 }).notNull(),

    email: varchar("email", { length: 255 }).notNull(),

    phone: varchar("phone", { length: 20 }).notNull(),

    enquiry: text("enquiry").notNull(),

    status: mysqlEnum("status", ["NEW", "CONTACTED", "CLOSED"])
      .default("NEW")
      .notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => [
    index("contact_enquiries_status_idx").on(table.status),
    index("contact_enquiries_email_idx").on(table.email),
  ],
);

export const payments = mysqlTable(
  "payments",
  {
    id: char({ length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),

    registrationId: char("registration_id", {
      length: 36,
    })
      .notNull()
      .references(() => registrations.id, {
        onDelete: "cascade",
      }),

    merchantOrderId: varchar("merchant_order_id", {
      length: 100,
    })
      .notNull()
      .unique(),

    razorpayOrderId: varchar("razorpay_order_id", {
      length: 100,
    }),

    amount: decimal({
      precision: 10,
      scale: 2,
    }).notNull(),

    currency: varchar({
      length: 3,
    })
      .default("INR")
      .notNull(),

    status: mysqlEnum("status", [
      "PENDING",
      "SUCCESS",
      "FAILED",
      "CANCELLED",
      "REFUNDED",
    ])
      .default("PENDING")
      .notNull(),

    paymentResponse: json("payment_response"),

    paidAt: timestamp("paid_at"),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => [
    index("payments_registration_id_idx").on(table.registrationId),

    index("payments_status_idx").on(table.status),

    index("payments_razorpay_order_id_idx").on(table.razorpayOrderId),
  ],
);
