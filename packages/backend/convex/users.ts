import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const getMany = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("users").collect();
  },
});

export const add = mutation({
  args: {
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();

    if (user === null) {
      throw new Error("Unauthorized");
    }

    const orgId = user.orgId as string

    if(!orgId) {
      throw new Error("Organization not found");
    }

    return await ctx.db.insert("users", {
      name: "jeje",
    });
  },
});