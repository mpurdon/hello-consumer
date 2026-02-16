// Fixture: Consumer tRPC router — consumes hello-api

import { z } from "zod";
import { router, publicProcedure } from "../trpc.js";
import { fetchGreeting, fetchGreetings } from "../../client/hello-api.js";

export const greetingsRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      const result = await fetchGreeting(input.id);
      const { data } = result;

      // Critical usage — display and business logic depend on these fields
      return {
        id: data.id,
        message: data.message,
        locale: data.locale,
        tone: data.metadata.tone,
        category: data.metadata.category,
        legacy: data.legacyCode, // Direct usage of legacyCode
      };
    }),

  list: publicProcedure.query(async () => {
    const result = await fetchGreetings();

    return {
      greetings: result.data.map((g) => ({
        id: g.id,
        message: g.message,
        locale: g.locale,
        tone: g.metadata.tone,
      })),
      total: result.total,
    };
  }),
});
