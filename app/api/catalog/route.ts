import { NextRequest, NextResponse } from "next/server";
import { FLIGHTS, HOTELS } from "@/data/destinations";
import { RESTAURANTS, SIGHTS, EVENTS } from "@/data/recommendations";

// Read-only catalog lookup, used for "alternatives" on item detail screens.
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const cityCode = searchParams.get("cityCode");

  let items: any[] = [];
  switch (type) {
    case "flight":
      items = FLIGHTS.filter((f) => f.destinationCode === cityCode);
      break;
    case "hotel":
      items = HOTELS.filter((h) => h.city === cityCode);
      break;
    case "restaurant":
      items = RESTAURANTS.filter((r) => r.city === cityCode);
      break;
    case "sight":
      items = SIGHTS.filter((s) => s.city === cityCode);
      break;
    case "event":
      items = EVENTS.filter((e) => e.city === cityCode);
      break;
    default:
      return NextResponse.json({ error: "Unknown type" }, { status: 400 });
  }

  return NextResponse.json({ items });
}
