import { NextRequest, NextResponse } from "next/server";
import { SERVICE_CATEGORIES, KITS } from "@/lib/data/services";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const popular = searchParams.get("popular") === "true";

  let categories = SERVICE_CATEGORIES;

  if (category) {
    categories = categories.filter((c) => c.id === category);
  }

  if (popular) {
    categories = categories.map((c) => ({
      ...c,
      services: c.services.filter((s) => s.popular),
    }));
  }

  return NextResponse.json({ categories, kits: KITS });
}
