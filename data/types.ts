export type CityCode = "IST" | "TBS" | "DXB";

export interface Destination {
  code: CityCode;
  city: string;
  country: string;
  dateFrom: string; // YYYY-MM-DD - default trip window for the mock
  dateTo: string;
  origin: string; // default origin city for flights
  originCode: string;
  description: string;
  image: string; // emoji or color placeholder
}

export interface Flight {
  id: string;
  destinationCode: CityCode;
  origin: string;
  originCode: string;
  destination: string;
  destinationFullCode: string;
  date: string; // departure date YYYY-MM-DD
  returnDate: string; // return date YYYY-MM-DD
  depart: string; // HH:mm
  arrive: string; // HH:mm
  returnDepart: string;
  returnArrive: string;
  airline: string;
  flightNumber: string;
  duration: string; // e.g. "3h 10m"
  stops: number;
  price: number; // per passenger, round trip, USD
  cabin: "economy" | "business";
}

export interface Hotel {
  id: string;
  city: CityCode;
  name: string;
  stars: number;
  pricePerNight: number; // USD
  rating: number; // 0-10
  area: string;
  amenities: string[];
  description: string;
  image: string;
}

export interface Restaurant {
  id: string;
  city: CityCode;
  name: string;
  cuisine: string;
  priceLevel: 1 | 2 | 3 | 4; // $ to $$$$
  rating: number;
  tags: string[];
  description: string;
}

export interface MuseumOrSight {
  id: string;
  city: CityCode;
  name: string;
  category: "museum" | "sight" | "landmark" | "nature" | "shopping";
  durationHrs: number;
  price: number; // entry fee USD, 0 if free
  tags: string[];
  description: string;
}

export interface EventItem {
  id: string;
  city: CityCode;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  category: "concert" | "festival" | "sport" | "exhibition" | "show";
  price: number;
  venue: string;
  description: string;
}

export type TripItemType =
  | "flight"
  | "hotel"
  | "restaurant"
  | "sight"
  | "event"
  | "esim"
  | "insurance"
  | "car";

export interface TripItem {
  id: string; // unique id within trip
  type: TripItemType;
  refId: string; // id of the referenced catalog entity
  title: string;
  subtitle?: string;
  price: number;
  day?: string; // YYYY-MM-DD for itinerary placement
  time?: string; // HH:mm for itinerary placement
  notes?: string;
  addedAt: string;
}

export interface Traveler {
  id: string;
  firstName: string;
  lastName: string;
  passport: string;
  dob: string; // YYYY-MM-DD
}

export type TripStatus = "draft" | "booked" | "paid";

export interface Trip {
  id: string;
  destinationCode: CityCode | null;
  city: string | null;
  dateFrom: string | null;
  dateTo: string | null;
  travelersCount: number;
  travelers: Traveler[];
  items: TripItem[];
  status: TripStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AddOnService {
  id: string;
  type: "esim" | "insurance" | "car";
  title: string;
  description: string;
  price: number;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  cards?: ResultCard[];
}

export interface ResultCard {
  kind:
    | "flight"
    | "hotel"
    | "restaurant"
    | "sight"
    | "event"
    | "trip_summary";
  items: any[];
}
