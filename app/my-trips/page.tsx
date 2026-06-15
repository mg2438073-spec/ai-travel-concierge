"use client";

import { useEffect, useState } from "react";
import { Trip } from "@/data/types";

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

const TYPE_LABEL: Record<string, string> = {
  flight: "Перелёт",
  hotel: "Отель",
  restaurant: "Ресторан",
  sight: "Достопримечательность",
  event: "Событие",
};

export default function MyTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/my-trips")
      .then((r) => r.json())
      .then((data) => {
        setTrips(data.trips ?? []);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-slate-400">Загрузка...</div>;

  if (trips.length === 0) {
    return (
      <div className="text-slate-500">
        Здесь появятся оплаченные поездки. Соберите поездку в диалоге и завершите оплату.
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Мои поездки</h1>
      {trips.map((trip) => {
        const flight = trip.items.find((i) => i.type === "flight");
        const hotel = trip.items.find((i) => i.type === "hotel");
        const total = trip.items.reduce(
          (sum, i) => sum + (i.type === "flight" ? i.price * trip.travelersCount : i.price),
          0
        );
        return (
          <div key={trip.id} className="card space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold text-lg">{trip.city}</div>
                <div className="text-sm text-slate-500">
                  {trip.dateFrom} – {trip.dateTo} · {trip.travelersCount} путешественник(ов)
                </div>
              </div>
              <div className="badge bg-green-50 text-green-700">Оплачено</div>
            </div>

            <div className="text-sm space-y-1">
              {flight && (
                <div>
                  ✈️ {flight.title} — {flight.subtitle}
                </div>
              )}
              {hotel && (
                <div>
                  🏨 {hotel.title} — {hotel.subtitle}
                </div>
              )}
              <div className="text-slate-400">
                Всего позиций в программе: {trip.items.filter((i) => !["flight", "hotel"].includes(i.type)).length}
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-slate-100 pt-2">
              <div className="font-semibold">Итого</div>
              <div className="text-xl font-bold">{money(total)}</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <DocStub label="Билеты" />
              <DocStub label="Подтверждение отеля" />
              <DocStub label="Программа" />
              <DocStub label="Чек об оплате" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function DocStub({ label }: { label: string }) {
  return (
    <div className="border border-dashed border-slate-300 rounded-lg p-2 text-center text-slate-400">
      📄 {label}
    </div>
  );
}
