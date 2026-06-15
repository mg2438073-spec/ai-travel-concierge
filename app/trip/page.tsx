"use client";

import { useEffect, useState } from "react";
import { Trip } from "@/data/types";
import TripSummary from "@/components/Trip/TripSummary";

export default function TripPage() {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/trip");
    const data = await res.json();
    setTrip(data.trip);
    setTotal(data.total);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleRemove(itemId: string) {
    await fetch(`/api/trip?itemId=${itemId}`, { method: "DELETE" });
    load();
  }

  if (loading || !trip) return <div className="text-slate-400">Загрузка...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Моя поездка</h1>
      <TripSummary trip={trip} total={total} onRemove={handleRemove} />
    </div>
  );
}
