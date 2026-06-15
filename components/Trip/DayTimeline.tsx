"use client";

import { Trip, TripItem } from "@/data/types";

const TYPE_ICON: Record<string, string> = {
  flight: "✈️",
  hotel: "🏨",
  restaurant: "🍽️",
  sight: "🗺️",
  event: "🎟️",
};

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

function dateRange(from: string, to: string): string[] {
  const dates: string[] = [];
  const start = new Date(from);
  const end = new Date(to);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

export default function DayTimeline({ trip }: { trip: Trip }) {
  if (!trip.dateFrom || !trip.dateTo) {
    return <div className="text-slate-400">Сначала выберите направление в диалоге с ассистентом.</div>;
  }

  const days = dateRange(trip.dateFrom, trip.dateTo);
  const itemsByDay: Record<string, TripItem[]> = {};
  const unscheduled: TripItem[] = [];

  for (const item of trip.items) {
    if (item.type === "flight" || item.type === "hotel") continue; // shown separately
    if (item.day && days.includes(item.day)) {
      itemsByDay[item.day] = itemsByDay[item.day] || [];
      itemsByDay[item.day].push(item);
    } else {
      unscheduled.push(item);
    }
  }
  for (const day of Object.keys(itemsByDay)) {
    itemsByDay[day].sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""));
  }

  const flight = trip.items.find((i) => i.type === "flight");
  const hotel = trip.items.find((i) => i.type === "hotel");

  return (
    <div className="space-y-4">
      {(flight || hotel) && (
        <div className="card space-y-2">
          {flight && (
            <div className="flex items-center gap-2 text-sm">
              <span>✈️</span>
              <span className="font-medium">{flight.title}</span>
              <span className="text-slate-400">— {flight.subtitle}</span>
            </div>
          )}
          {hotel && (
            <div className="flex items-center gap-2 text-sm">
              <span>🏨</span>
              <span className="font-medium">{hotel.title}</span>
              <span className="text-slate-400">— {hotel.subtitle}</span>
            </div>
          )}
        </div>
      )}

      {days.map((day, idx) => (
        <div key={day} className="card">
          <div className="font-semibold mb-2">
            День {idx + 1} · {day}
          </div>
          {(itemsByDay[day] ?? []).length === 0 ? (
            <div className="text-sm text-slate-400">Пока нет запланированных активностей.</div>
          ) : (
            <div className="space-y-2">
              {itemsByDay[day].map((item) => (
                <div key={item.id} className="flex items-center justify-between border-t border-slate-100 pt-2 first:border-0 first:pt-0">
                  <div className="flex items-center gap-2">
                    <span>{TYPE_ICON[item.type] ?? "•"}</span>
                    <div>
                      <div className="text-sm font-medium">{item.title}</div>
                      {item.subtitle && <div className="text-xs text-slate-500">{item.subtitle}</div>}
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    {item.time && <div className="text-xs text-slate-400">{item.time}</div>}
                    <div className="font-semibold">
                      {item.price === 0 ? "бесплатно" : money(item.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {unscheduled.length > 0 && (
        <div className="card">
          <div className="font-semibold mb-2">Без даты</div>
          <div className="space-y-2">
            {unscheduled.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <span>
                  {TYPE_ICON[item.type] ?? "•"} {item.title}
                </span>
                <span className="font-semibold">{item.price === 0 ? "бесплатно" : money(item.price)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
