"use client";

import { useEffect, useState } from "react";
import { Trip } from "@/data/types";
import DayTimeline from "@/components/Trip/DayTimeline";

export default function PlanPage() {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/trip")
      .then((r) => r.json())
      .then((data) => {
        setTrip(data.trip);
        setLoading(false);
      });
  }, []);

  if (loading || !trip) return <div className="text-slate-400">Загрузка...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Дневной план</h1>
      <DayTimeline trip={trip} />
    </div>
  );
}
