"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Trip, TripItem } from "@/data/types";

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

function nightsBetween(dateFrom: string, dateTo: string) {
  const a = new Date(dateFrom).getTime();
  const b = new Date(dateTo).getTime();
  return Math.max(Math.round((b - a) / (1000 * 60 * 60 * 24)), 1);
}

export default function ItemDetailPage() {
  const { itemId } = useParams<{ itemId: string }>();
  const router = useRouter();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [alternatives, setAlternatives] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/trip");
    const data = await res.json();
    setTrip(data.trip);

    const item: TripItem | undefined = data.trip.items.find((i: TripItem) => i.id === itemId);
    if (item && data.trip.destinationCode) {
      const altRes = await fetch(
        `/api/catalog?type=${item.type}&cityCode=${data.trip.destinationCode}`
      );
      const altData = await altRes.json();
      setAlternatives(altData.items ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  if (loading || !trip) return <div className="text-slate-400">Загрузка...</div>;

  const item = trip.items.find((i) => i.id === itemId);
  if (!item) return <div className="text-slate-400">Позиция не найдена.</div>;

  async function selectAlternative(alt: any) {
    let patch: Partial<TripItem> = {};
    switch (item!.type) {
      case "flight":
        patch = {
          refId: alt.id,
          title: `${alt.origin} → ${alt.destination} (${alt.airline})`,
          subtitle: `${alt.date} ${alt.depart} → ${alt.arrive}, обратно ${alt.returnDate}`,
          price: alt.price,
        };
        break;
      case "hotel": {
        const n = trip!.dateFrom && trip!.dateTo ? nightsBetween(trip!.dateFrom, trip!.dateTo) : 1;
        patch = {
          refId: alt.id,
          title: alt.name,
          subtitle: `${alt.area}, ${alt.stars}★, ${n} ноч.`,
          price: alt.pricePerNight * n,
        };
        break;
      }
      case "restaurant":
        patch = {
          refId: alt.id,
          title: alt.name,
          subtitle: `${alt.cuisine}, ${"$".repeat(alt.priceLevel)}`,
          price: alt.priceLevel * 10,
        };
        break;
      case "sight":
        patch = {
          refId: alt.id,
          title: alt.name,
          subtitle: `${alt.category}, ~${alt.durationHrs} ч`,
          price: alt.price,
        };
        break;
      case "event":
        patch = {
          refId: alt.id,
          title: alt.title,
          subtitle: `${alt.venue}, ${alt.date} ${alt.time}`,
          price: alt.price,
          day: alt.date,
          time: alt.time,
        };
        break;
    }

    await fetch("/api/trip", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId: item!.id, itemPatch: patch }),
    });
    load();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => router.push("/trip")} className="text-sm text-brand-600 mb-4 hover:underline">
        ← К поездке
      </button>

      <div className="card mb-6">
        <div className="text-xs text-slate-400 mb-1">Выбрано сейчас</div>
        <div className="font-semibold text-lg">{item.title}</div>
        {item.subtitle && <div className="text-sm text-slate-500">{item.subtitle}</div>}
        <div className="text-xl font-bold mt-2">
          {money(item.type === "flight" ? item.price * (trip.travelersCount || 1) : item.price)}
        </div>
      </div>

      <h2 className="font-semibold mb-3">Альтернативы</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {alternatives
          .filter((a) => a.id !== item.refId)
          .map((alt) => (
            <div key={alt.id} className="card">
              <div className="font-medium">{alt.name ?? alt.title ?? `${alt.origin} → ${alt.destination}`}</div>
              <div className="text-sm text-slate-500">
                {alt.airline || alt.area || alt.cuisine || alt.category || alt.venue}
              </div>
              <div className="text-lg font-bold mt-2">
                {money(alt.price ?? alt.pricePerNight ?? 0)}
                {alt.pricePerNight ? <span className="text-xs text-slate-400"> / ночь</span> : null}
              </div>
              <button className="btn-secondary text-sm mt-2 w-full" onClick={() => selectAlternative(alt)}>
                Выбрать
              </button>
            </div>
          ))}
        {alternatives.length === 0 && (
          <div className="text-slate-400 text-sm">Альтернативы недоступны.</div>
        )}
      </div>
    </div>
  );
}
