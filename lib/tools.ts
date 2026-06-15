import {
  DESTINATIONS,
  FLIGHTS,
  HOTELS,
  findDestinationByCityName,
} from "@/data/destinations";
import { RESTAURANTS, SIGHTS, EVENTS } from "@/data/recommendations";
import {
  addItemToTrip,
  getCurrentTrip,
  removeItemFromTrip,
  setDestination,
  setTravelersCount,
  tripTotal,
} from "@/lib/tripStore";
import { CityCode, TripItemType } from "@/data/types";

function resolveCity(cityInput: string) {
  const dest = findDestinationByCityName(cityInput);
  return dest ?? null;
}

function nights(dateFrom: string, dateTo: string): number {
  const a = new Date(dateFrom).getTime();
  const b = new Date(dateTo).getTime();
  const diff = Math.round((b - a) / (1000 * 60 * 60 * 24));
  return Math.max(diff, 1);
}

// ---------- Tool implementations ----------

export function search_flights(args: {
  destination: string;
  origin?: string;
  dateFrom?: string;
  dateTo?: string;
  passengers?: number;
}) {
  const dest = resolveCity(args.destination);
  if (!dest) {
    return { error: `Направление "${args.destination}" не найдено в каталоге. Доступны: Стамбул, Тбилиси, Дубай.` };
  }
  const flights = FLIGHTS.filter((f) => f.destinationCode === dest.code);
  return {
    destination: dest.city,
    destinationCode: dest.code,
    tripWindow: { dateFrom: dest.dateFrom, dateTo: dest.dateTo },
    passengers: args.passengers ?? 1,
    flights,
  };
}

export function search_hotels(args: {
  city: string;
  dateFrom?: string;
  dateTo?: string;
  guests?: number;
  preferences?: string;
}) {
  const dest = resolveCity(args.city);
  if (!dest) {
    return { error: `Город "${args.city}" не найден в каталоге. Доступны: Стамбул, Тбилиси, Дубай.` };
  }
  let hotels = HOTELS.filter((h) => h.city === dest.code);

  const prefs = (args.preferences ?? "").toLowerCase();
  if (prefs) {
    if (prefs.includes("дешев") || prefs.includes("бюджет") || prefs.includes("эконом")) {
      hotels = [...hotels].sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (prefs.includes("люкс") || prefs.includes("5*") || prefs.includes("дорог") || prefs.includes("премиум")) {
      hotels = [...hotels].sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (prefs.includes("спа") || prefs.includes("бассейн")) {
      hotels = hotels.filter((h) =>
        h.amenities.some((a) => a.toLowerCase().includes("спа") || a.toLowerCase().includes("бассейн"))
      );
    }
  }

  const dateFrom = args.dateFrom ?? dest.dateFrom;
  const dateTo = args.dateTo ?? dest.dateTo;
  const nightsCount = nights(dateFrom, dateTo);

  return {
    city: dest.city,
    cityCode: dest.code,
    tripWindow: { dateFrom, dateTo },
    nights: nightsCount,
    guests: args.guests ?? 1,
    hotels: hotels.map((h) => ({
      ...h,
      totalPrice: h.pricePerNight * nightsCount,
    })),
  };
}

export function get_recommendations(args: {
  city: string;
  interests?: string[] | string;
}) {
  const dest = resolveCity(args.city);
  if (!dest) {
    return { error: `Город "${args.city}" не найден в каталоге.` };
  }

  const interestsArr = Array.isArray(args.interests)
    ? args.interests
    : typeof args.interests === "string" && args.interests.length > 0
    ? args.interests.split(/[,;]\s*/)
    : [];
  const interests = interestsArr.map((i) => i.toLowerCase());

  let restaurants = RESTAURANTS.filter((r) => r.city === dest.code);
  let sights = SIGHTS.filter((s) => s.city === dest.code);

  if (interests.length > 0) {
    const matchScore = (tags: string[], description: string, cuisineOrCategory: string) => {
      const haystack = (tags.join(" ") + " " + description + " " + cuisineOrCategory).toLowerCase();
      return interests.reduce((score, interest) => score + (haystack.includes(interest) ? 1 : 0), 0);
    };
    restaurants = [...restaurants].sort(
      (a, b) =>
        matchScore(b.tags, b.description, b.cuisine) - matchScore(a.tags, a.description, a.cuisine)
    );
    sights = [...sights].sort(
      (a, b) =>
        matchScore(b.tags, b.description, b.category) - matchScore(a.tags, a.description, a.category)
    );
  }

  return {
    city: dest.city,
    cityCode: dest.code,
    interests: interestsArr,
    restaurants,
    sights,
  };
}

export function get_events(args: {
  city: string;
  dateFrom?: string;
  dateTo?: string;
}) {
  const dest = resolveCity(args.city);
  if (!dest) {
    return { error: `Город "${args.city}" не найден в каталоге.` };
  }
  const dateFrom = args.dateFrom ?? dest.dateFrom;
  const dateTo = args.dateTo ?? dest.dateTo;

  const events = EVENTS.filter(
    (e) => e.city === dest.code && e.date >= dateFrom && e.date <= dateTo
  );

  return {
    city: dest.city,
    cityCode: dest.code,
    window: { dateFrom, dateTo },
    events,
  };
}

export function add_to_trip(args: {
  type: TripItemType;
  refId: string;
  day?: string;
  time?: string;
  notes?: string;
}) {
  let title = "";
  let subtitle = "";
  let price = 0;
  let destinationCode: CityCode | null = null;
  let city: string | null = null;
  let dateFrom: string | null = null;
  let dateTo: string | null = null;

  switch (args.type) {
    case "flight": {
      const f = FLIGHTS.find((x) => x.id === args.refId);
      if (!f) return { error: `Рейс ${args.refId} не найден.` };
      title = `${f.origin} → ${f.destination} (${f.airline})`;
      subtitle = `${f.date} ${f.depart} → ${f.arrive}, обратно ${f.returnDate}`;
      price = f.price;
      destinationCode = f.destinationCode;
      const dest = DESTINATIONS.find((d) => d.code === f.destinationCode);
      city = dest?.city ?? null;
      dateFrom = f.date;
      dateTo = f.returnDate;
      break;
    }
    case "hotel": {
      const h = HOTELS.find((x) => x.id === args.refId);
      if (!h) return { error: `Отель ${args.refId} не найден.` };
      const dest = DESTINATIONS.find((d) => d.code === h.city);
      const trip = getCurrentTrip();
      const df = trip.dateFrom ?? dest?.dateFrom ?? "";
      const dt = trip.dateTo ?? dest?.dateTo ?? "";
      const nightsCount = df && dt ? nights(df, dt) : 1;
      title = h.name;
      subtitle = `${h.area}, ${h.stars}★, ${nightsCount} ноч.`;
      price = h.pricePerNight * nightsCount;
      destinationCode = h.city;
      city = dest?.city ?? null;
      break;
    }
    case "restaurant": {
      const r = RESTAURANTS.find((x) => x.id === args.refId);
      if (!r) return { error: `Ресторан ${args.refId} не найден.` };
      title = r.name;
      subtitle = `${r.cuisine}, ${"$".repeat(r.priceLevel)}`;
      price = r.priceLevel * 10; // mock average bill per person
      destinationCode = r.city;
      break;
    }
    case "sight": {
      const s = SIGHTS.find((x) => x.id === args.refId);
      if (!s) return { error: `Достопримечательность ${args.refId} не найдена.` };
      title = s.name;
      subtitle = `${s.category}, ~${s.durationHrs} ч`;
      price = s.price;
      destinationCode = s.city;
      break;
    }
    case "event": {
      const e = EVENTS.find((x) => x.id === args.refId);
      if (!e) return { error: `Событие ${args.refId} не найдено.` };
      title = e.title;
      subtitle = `${e.venue}, ${e.date} ${e.time}`;
      price = e.price;
      destinationCode = e.city;
      if (!args.day) (args as any).day = e.date;
      if (!args.time) (args as any).time = e.time;
      break;
    }
    case "esim":
    case "insurance":
    case "car": {
      title = args.refId;
      price = 0;
      break;
    }
  }

  // If trip has no destination yet, set it from the first item added.
  const trip = getCurrentTrip();
  if (!trip.destinationCode && destinationCode) {
    const dest = DESTINATIONS.find((d) => d.code === destinationCode);
    if (dest) {
      setDestination(destinationCode, city ?? dest.city, dateFrom ?? dest.dateFrom, dateTo ?? dest.dateTo);
    }
  }

  const updated = addItemToTrip({
    type: args.type,
    refId: args.refId,
    title,
    subtitle,
    price,
    day: args.day,
    time: args.time,
    notes: args.notes,
  });

  return { ok: true, trip: summarizeTrip(updated) };
}

export function remove_from_trip(args: { itemId: string }) {
  const updated = removeItemFromTrip(args.itemId);
  return { ok: true, trip: summarizeTrip(updated) };
}

export function get_trip() {
  const trip = getCurrentTrip();
  return summarizeTrip(trip);
}

export function set_travelers_count(args: { count: number }) {
  const trip = setTravelersCount(args.count);
  return { ok: true, trip: summarizeTrip(trip) };
}

function summarizeTrip(trip: ReturnType<typeof getCurrentTrip>) {
  return {
    id: trip.id,
    destination: trip.city,
    destinationCode: trip.destinationCode,
    dateFrom: trip.dateFrom,
    dateTo: trip.dateTo,
    travelersCount: trip.travelersCount,
    status: trip.status,
    items: trip.items,
    total: tripTotal(trip),
  };
}

// ---------- Dispatcher ----------

export const TOOL_HANDLERS: Record<string, (args: any) => any> = {
  search_flights,
  search_hotels,
  get_recommendations,
  get_events,
  add_to_trip,
  remove_from_trip,
  get_trip,
  set_travelers_count,
};
