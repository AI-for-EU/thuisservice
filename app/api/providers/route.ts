import { NextRequest, NextResponse } from "next/server";
import { MOCK_PROVIDERS } from "@/lib/data/providers";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const minRating = parseFloat(searchParams.get("minRating") || "0");
  const ecoFriendly = searchParams.get("ecoFriendly") === "true";
  const featured = searchParams.get("featured") === "true";

  let providers = MOCK_PROVIDERS.filter((p) => p.status === "active");

  if (category) {
    providers = providers.filter((p) => p.categories.includes(category as never));
  }

  if (minRating > 0) {
    providers = providers.filter((p) => p.rating >= minRating);
  }

  if (ecoFriendly) {
    providers = providers.filter((p) => p.ecoFriendly);
  }

  if (featured) {
    providers = providers.filter((p) => p.badges.includes("top_provider"));
  }

  // Sort by rating desc
  providers.sort((a, b) => b.rating - a.rating);

  return NextResponse.json({ providers, total: providers.length });
}
