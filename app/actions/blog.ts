"use server";

import { createPost, updatePost, BlogPost } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function savePostAction(id: string, isNew: boolean, payload: Partial<BlogPost>) {
  try {
    // Ensure slug is generated if missing
    if (!payload.slug && payload.title) {
      payload.slug = payload.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    }

    const { data, error } = isNew 
      ? await createPost(payload) 
      : await updatePost(id, payload);

    if (error) {
      console.error("Supabase Error:", error.message);
      return { success: false, error: error.message };
    }

    // Refresh all relevant paths
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    revalidatePath(`/blog/${payload.slug}`);

    return { success: true, data };
  } catch (err: any) {
    console.error("Action Exception:", err);
    return { success: false, error: err.message };
  }
}