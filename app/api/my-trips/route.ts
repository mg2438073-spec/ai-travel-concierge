import { NextResponse } from "next/server";
import { getMyTrips } from "@/lib/tripStore";

export async function GET() {
  const trips = getMyTrips();
  return NextResponse.json({ trips });
}
