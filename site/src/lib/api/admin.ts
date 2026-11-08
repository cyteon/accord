import { query } from "@solidjs/router";
import { requireAdmin } from "../server/auth";
import db from "../server/db";
import { messages, users } from "../server/db/schema";
import { count } from "drizzle-orm";
import { redis } from "../server/realtime";

export const getOverview = query(async () => {
  "use server";
  await requireAdmin();

  const [totalUsers, totalMessages] = await Promise.all([
    db.select({ count: count() }).from(users),
    db.select({ count: count() }).from(messages),
  ]);

  const raw = await redis.get("gateway:stats");
  const parsed = raw ? JSON.parse(raw) : null;

  return {
    totalUsers: totalUsers[0].count,
    totalMessages: totalMessages[0].count,
    onlineUsers: parsed?.onlineUsers ?? -1,
  };
}, "getOverview");

export const getUserList = query(async (page: number) => {
  "use server";
  await requireAdmin();

  const pageSize = 10;
  const offset = (page - 1) * pageSize;

  const [usersList, usersCount] = await Promise.all([
    db
      .select({
        id: users.id,
        username: users.username,
        displayName: users.displayName,
        email: users.email,
        createdAt: users.createdAt,
      })
      .from(users)
      .limit(pageSize)
      .offset(offset),

    db.select({ count: count() }).from(users),
  ]);

  return {
    users: usersList,
    totalPages: Math.ceil(usersCount[0].count / pageSize),
  };
});
