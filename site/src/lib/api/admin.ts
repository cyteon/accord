import { query } from "@solidjs/router";
import { requireAdmin } from "../server/auth";
import db from "../server/db";
import { messages, users } from "../server/db/schema";
import { count } from "drizzle-orm";
import { redis } from "../server/realtime";

export const getOverview = query(async () => {
  "use server";
  const self = await requireAdmin();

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
