"use client";

import Link from "next/link";
import { ResultCard } from "@/data/types";

const TYPE_LABEL: Record<string, string> = {
  flight: "рейс",
  hotel: "отель",
  restaurant: "ресторан",
  sight: "место",
  event: "событие",
};

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

export default function ResultCards({
  cards,
  onAdd,
}: {
  cards: ResultCard[];
  onAdd: (type: string, refId: string, title: string) => void;
}) {
  if (!cards || cards.length === 0) return null;

  return (
    <div className="space-y-4 mt-3">
      {cards.map((card, idx) => {
        switch (card.kind) {
          case "flight":
            return (
              <CardGrid key={idx} title="Рейсы">
                {card.items.map((f) => (
                  <div key={f.id} className="card">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold">{f.airline}</div>
                        <div className="text-xs text-slate-500">{f.flightNumber}</div>
                      </div>
                      <div className="badge">{f.cabin === "business" ? "Бизнес" : "Эконом"}</div>
                    </div>
                    <div className="text-sm mt-2">
                      {f.origin} → {f.destination}
                    </div>
                    <div className="text-sm text-slate-600">
                      Туда: {f.date} {f.depart}–{f.arrive}
                    </div>
                    <div className="text-sm text-slate-600">
                      Обратно: {f.returnDate} {f.returnDepart}–{f.returnArrive}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      В пути {f.duration}
                      {f.stops > 0 ? `, ${f.stops} пересадка` : ", без пересадок"}
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <div className="text-lg font-bold">{money(f.price)} / чел.</div>
                      <button
                        className="btn-primary text-sm"
                        onClick={() => onAdd("flight", f.id, `${f.origin} → ${f.destination} (${f.airline})`)}
                      >
                        Добавить
                      </button>
                    </div>
                  </div>
                ))}
              </CardGrid>
            );

          case "hotel":
            return (
              <CardGrid key={idx} title="Отели">
                {card.items.map((h) => (
                  <div key={h.id} className="card">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold">
                          {h.image} {h.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {h.area} · {h.stars}★ · рейтинг {h.rating}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 mt-2">{h.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {h.amenities.map((a: string) => (
                        <span key={a} className="badge">
                          {a}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <div>
                        <div className="text-lg font-bold">{money(h.totalPrice ?? h.pricePerNight)}</div>
                        <div className="text-xs text-slate-400">{money(h.pricePerNight)} / ночь</div>
                      </div>
                      <button className="btn-primary text-sm" onClick={() => onAdd("hotel", h.id, h.name)}>
                        Добавить
                      </button>
                    </div>
                  </div>
                ))}
              </CardGrid>
            );

          case "restaurant":
            return (
              <CardGrid key={idx} title="Рестораны">
                {card.items.map((r) => (
                  <div key={r.id} className="card">
                    <div className="font-semibold">{r.name}</div>
                    <div className="text-xs text-slate-500">
                      {r.cuisine} · {"$".repeat(r.priceLevel)} · рейтинг {r.rating}
                    </div>
                    <p className="text-sm text-slate-600 mt-2">{r.description}</p>
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex flex-wrap gap-1">
                        {r.tags.map((t: string) => (
                          <span key={t} className="badge">
                            {t}
                          </span>
                        ))}
                      </div>
                      <button className="btn-secondary text-sm" onClick={() => onAdd("restaurant", r.id, r.name)}>
                        В план
                      </button>
                    </div>
                  </div>
                ))}
              </CardGrid>
            );

          case "sight":
            return (
              <CardGrid key={idx} title="Музеи и достопримечательности">
                {card.items.map((s) => (
                  <div key={s.id} className="card">
                    <div className="font-semibold">{s.name}</div>
                    <div className="text-xs text-slate-500">
                      {s.category} · ~{s.durationHrs} ч · {s.price === 0 ? "бесплатно" : money(s.price)}
                    </div>
                    <p className="text-sm text-slate-600 mt-2">{s.description}</p>
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex flex-wrap gap-1">
                        {s.tags.map((t: string) => (
                          <span key={t} className="badge">
                            {t}
                          </span>
                        ))}
                      </div>
                      <button className="btn-secondary text-sm" onClick={() => onAdd("sight", s.id, s.name)}>
                        В план
                      </button>
                    </div>
                  </div>
                ))}
              </CardGrid>
            );

          case "event":
            return (
              <CardGrid key={idx} title="События на даты поездки">
                {card.items.map((e) => (
                  <div key={e.id} className="card">
                    <div className="font-semibold">{e.title}</div>
                    <div className="text-xs text-slate-500">
                      {e.venue} · {e.date} {e.time}
                    </div>
                    <p className="text-sm text-slate-600 mt-2">{e.description}</p>
                    <div className="flex justify-between items-center mt-3">
                      <div className="text-sm font-semibold">{e.price === 0 ? "бесплатно" : money(e.price)}</div>
                      <button className="btn-secondary text-sm" onClick={() => onAdd("event", e.id, e.title)}>
                        В план
                      </button>
                    </div>
                  </div>
                ))}
              </CardGrid>
            );

          case "trip_summary": {
            const trip = card.items[0];
            return (
              <div key={idx} className="card border-brand-100 bg-brand-50/40">
                <div className="font-semibold mb-1">Текущая поездка</div>
                <div className="text-sm text-slate-600">
                  {trip.destination ?? "Направление не выбрано"} · {trip.dateFrom} – {trip.dateTo} ·{" "}
                  {trip.travelersCount} путешественник(ов)
                </div>
                <div className="text-sm mt-1">Позиций: {trip.items?.length ?? 0}</div>
                <div className="flex justify-between items-center mt-3">
                  <div className="text-lg font-bold">{money(trip.total ?? 0)}</div>
                  <Link href="/trip" className="btn-primary text-sm">
                    Открыть поездку
                  </Link>
                </div>
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}

function CardGrid({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-slate-400 mb-2">{title}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{children}</div>
    </div>
  );
}
