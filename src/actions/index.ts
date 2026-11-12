import { ActionError, defineAction } from "astro:actions";
import { z } from "astro/zod";
import { endSession, startSession } from "../lib/auth";
import { verifyDummy, verifyPassword } from "../lib/passwords";
import { findUserByEmail } from "../lib/users";

// One message for every failure, so it does not show which emails exist.
const LOGIN_ERROR = "Those details don't match an account.";

export const server = {
  auth: {
    login: defineAction({
      accept: "form",
      input: z.object({
        email: z.string(),
        password: z.string(),
      }),
      handler: async ({ email, password }, context): Promise<{ ok: true }> => {
        const user = findUserByEmail(email);
        // Unknown email: still spend one argon2 check (timing).
        const passwordOk = user
          ? await verifyPassword(user.passwordHash, password)
          : await verifyDummy();

        if (!user || !passwordOk || !user.active || !context.session) {
          throw new ActionError({ code: "UNAUTHORIZED", message: LOGIN_ERROR });
        }
        await startSession(context.session, user);
        return { ok: true };
      },
    }),
    logout: defineAction({
      accept: "form",
      handler: (_input, context): { ok: true } => {
        if (context.session) endSession(context.session);
        return { ok: true };
      },
    }),
  },
};
