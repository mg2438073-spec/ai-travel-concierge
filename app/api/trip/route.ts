import { NextRequest, NextResponse } from "next/server";
import {
  getCurrentTrip,
  removeItemFromTrip,
  resetCurrentTrip,
  setTravelers,
  setTravelersCount,
  tripTotal,
  updateItemInTrip,
} from "@/lib/tripStore";

export async function GET() {
  const trip = getCurrentTrip();
  return NextResponse.json({ trip, total: tripTotal(trip) });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  let trip = getCurrentTrip();

  if (body.travelers) {
    trip = setTravelers(body.travelers);
  }
  if (typeof body.travelersCount === "number") {
    trip = setTravelersCount(body.travelersCount);
  }
  if (body.itemId && body.itemPatch) {
    trip = updateItemInTrip(body.itemId, body.itemPatch);
  }

  return NextResponse.json({ trip, total: tripTotal(trip) });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const itemId = searchParams.get("itemId");
  const reset = searchParams.get("reset");

  if (reset === "true") {
    const trip = resetCurrentTrip();
    return NextResponse.json({ trip, total: tripTotal(trip) });
  }

  if (!itemId) {
    return NextResponse.json({ error: "itemId is required" }, { status: 400 });
  }
  const trip = removeItemFromTrip(itemId);
  return NextResponse.json({ trip, total: tripTotal(trip) });
}
