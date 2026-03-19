import { z } from "zod";

// Existing schema
const postSchema = z.object({
  id: z.number(),
  img_url: z.string(),
  caption: z.string().nullable(),
  created_at: z.string(),
});

const postsSchema = z.array(postSchema);

// Create post schema (new)
export const createPostInputSchema = z
  .object({
    caption: z.string().min(1).max(255).optional(),
    image: z.instanceof(File).optional(),
  })
  .refine((data) => data.caption || data.image, {
    message: "Either an image or a caption is required.",
    path: ["image"],
  });

// Types
type Post = z.infer<typeof postSchema>;
export type CreatePostInput = z.infer<typeof createPostInputSchema>;

export { postSchema, postsSchema };
export type { Post };