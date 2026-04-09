import { NextRequest, NextResponse } from "next/server";
import { getPublishedProducts, getProductBySlug } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  try {
    if (slug) {
      const { data, error } = await getProductBySlug(slug);
      if (error || !data) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(data);
    } else {
      const { data } = await getPublishedProducts();
      return NextResponse.json(data || []);
    }
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
