import { NextResponse } from "next/server";
import { getCurrentTrip, markTripPaid, resetCurrentTrip, tripTotal } from "@/lib/tripStore";

// Mock payment endpoint — no real charge happens.
export async function POST() {
  const trip = getCurrentTrip();
  if (trip.items.length === 0) {
    return NextResponse.json({ error: "Поездка пуста" }, { status: 400 });
  }

  const total = tripTotal(trip);
  const paidTrip = markTripPaid();

  // Start a fresh draft trip for the next session.
  resetCurrentTrip();

  return NextResponse.json({
    ok: true,
    message: "Оплата прошла",
    total,
    tripId: paidTrip.id,
  });
}
