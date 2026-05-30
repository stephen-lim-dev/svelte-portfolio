import { z } from "zod";

export const formSchema = z.object({
    message: z.string().min(2).max(512),
    identifier: z.string().max(32).nullable(),
});

export type FormSchema = typeof formSchema;