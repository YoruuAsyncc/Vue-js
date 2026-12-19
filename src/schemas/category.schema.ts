import z from "zod";

export const categorySchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  description: z.string().trim().optional(),
});

export type CategorySchemaType = z.infer<typeof categorySchema>;
