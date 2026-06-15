import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { Trip, TripItem, Traveler } from "@/data/types";

const STORE_DIR = path.join(process.cwd(), "data", "store");
const TRIP_FILE = path.join(STORE_DIR, "current-trip.json");
const MY_TRIPS_FILE = path.join(STORE_DIR, "my-trips.json");

function ensureStore() {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
}

function emptyTrip(): Trip {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    destinationCode: null,
    city: null,
    dateFrom: null,
    dateTo: null,
    travelersCount: 1,
    travelers: [],
    items: [],
    status: "draft",
    createdAt: now,
    updatedAt: now,
  };
}

export function getCurrentTrip(): Trip {
  ensureStore();
  if (!fs.existsSync(TRIP_FILE)) {
    const trip = emptyTrip();
    fs.writeFileSync(TRIP_FILE, JSON.stringify(trip, null, 2));
    return trip;
  }
  const raw = fs.readFileSync(TRIP_FILE, "utf-8");
  try {
    return JSON.parse(raw) as Trip;
  } catch {
    const trip = emptyTrip();
    fs.writeFileSync(TRIP_FILE, JSON.stringify(trip, null, 2));
    return trip;
  }
}

export function saveCurrentTrip(trip: Trip): Trip {
  ensureStore();
  trip.updatedAt = new Date().toISOString();
  fs.writeFileSync(TRIP_FILE, JSON.stringify(trip, null, 2));
  return trip;
}

export function resetCurrentTrip(): Trip {
  const trip = emptyTrip();
  saveCurrentTrip(trip);
  return trip;
}

export function setDestination(
  destinationCode: Trip["destinationCode"],
  city: string,
  dateFrom: string,
  dateTo: string
): Trip {
  const trip = getCurrentTrip();
  trip.destinationCode = destinationCode;
  trip.city = city;
  trip.dateFrom = dateFrom;
  trip.dateTo = dateTo;
  return saveCurrentTrip(trip);
}

export function addItemToTrip(item: Omit<TripItem, "id" | "addedAt">): Trip {
  const trip = getCurrentTrip();
  const newItem: TripItem = {
    ...item,
    id: randomUUID(),
    addedAt: new Date().toISOString(),
  };
  trip.items.push(newItem);
  return saveCurrentTrip(trip);
}

export function removeItemFromTrip(itemId: string): Trip {
  const trip = getCurrentTrip();
  trip.items = trip.items.filter((i) => i.id !== itemId);
  return saveCurrentTrip(trip);
}

export function updateItemInTrip(
  itemId: string,
  patch: Partial<TripItem>
): Trip {
  const trip = getCurrentTrip();
  trip.items = trip.items.map((i) =>
    i.id === itemId ? { ...i, ...patch } : i
  );
  return saveCurrentTrip(trip);
}

export function setTravelers(travelers: Traveler[]): Trip {
  const trip = getCurrentTrip();
  trip.travelers = travelers;
  trip.travelersCount = travelers.length || trip.travelersCount;
  return saveCurrentTrip(trip);
}

export function setTravelersCount(count: number): Trip {
  const trip = getCurrentTrip();
  trip.travelersCount = count;
  return saveCurrentTrip(trip);
}

export function markTripPaid(): Trip {
  const trip = getCurrentTrip();
  trip.status = "paid";
  saveCurrentTrip(trip);

  // archive a copy into "my trips"
  ensureStore();
  let myTrips: Trip[] = [];
  if (fs.existsSync(MY_TRIPS_FILE)) {
    try {
      myTrips = JSON.parse(fs.readFileSync(MY_TRIPS_FILE, "utf-8"));
    } catch {
      myTrips = [];
    }
  }
  myTrips.unshift({ ...trip, id: randomUUID() });
  fs.writeFileSync(MY_TRIPS_FILE, JSON.stringify(myTrips, null, 2));

  return trip;
}

export function getMyTrips(): Trip[] {
  ensureStore();
  if (!fs.existsSync(MY_TRIPS_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(MY_TRIPS_FILE, "utf-8"));
  } catch {
    return [];
  }
}

// Flight price is per passenger and is multiplied by travelersCount.
// Hotel price is stored as the total for the whole stay (computed when added).
// All other items are stored as a flat total price.
export function tripTotal(trip: Trip): number {
  return trip.items.reduce((sum, item) => {
    if (item.type === "flight") return sum + item.price * (trip.travelersCount || 1);
    return sum + item.price;
  }, 0);
}
