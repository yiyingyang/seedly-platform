import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { addToWaitlist, getFeaturedStartups, getAllStartups, getStartupBySlug } from "./db";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  waitlist: router({
    join: publicProcedure
      .input(z.object({
        email: z.string().email(),
        firstName: z.string().optional(),
        lastName: z.string().optional(),
        investmentExperience: z.enum(["beginner", "intermediate", "advanced"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const result = await addToWaitlist({
          email: input.email,
          firstName: input.firstName,
          lastName: input.lastName,
          investmentExperience: input.investmentExperience,
          status: "pending",
        });
        return { success: !!result, message: result ? "Added to waitlist" : "Failed to join waitlist" };
      }),
  }),

  startups: router({
    featured: publicProcedure.query(async () => {
      return await getFeaturedStartups();
    }),
    all: publicProcedure.query(async () => {
      return await getAllStartups();
    }),
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return await getStartupBySlug(input.slug);
      }),
  }),
});

export type AppRouter = typeof appRouter;
