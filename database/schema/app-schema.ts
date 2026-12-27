import { defineRelations, sql } from "drizzle-orm";
import { pgTable, text, uuid, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { users } from "@/database/schema/auth-schema";
 

export const usersTodos = pgTable("users_todos", {
  id: uuid("id")
    .default(sql`gen_random_uuid()`)
    .primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  todosTitle: text("todos_title").notNull(),
  todosDesc: text("todos_desc"),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const appRelations = defineRelations(
  { users, usersTodos },
  (r) => ({
    usersTodos: {
      users: r.one.users({
        from: r.usersTodos.userId,
        to: r.users.id,
      })
    },
    users: {
      usersTodos: r.many.usersTodos({
        from: r.users.id,
        to: r.usersTodos.userId,
      }),
    },
  })
);