import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";
import { sendContactEmail } from "./contact.server";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    await sendContactEmail(data);
    return { ok: true as const };
  });
