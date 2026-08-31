import { mysqlTable, int, varchar, mysqlEnum, timestamp } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id:        int().autoincrement().primaryKey(),
  name:      varchar({ length: 255 }).notNull(),
  email:     varchar({ length: 255 }).notNull().unique(),
  phone:     varchar({ length: 20 }),
  password:  varchar({ length: 255 }).notNull(),
  role:      mysqlEnum(["ADMIN", "USER"]).default("USER").notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().onUpdateNow().notNull(),
});
