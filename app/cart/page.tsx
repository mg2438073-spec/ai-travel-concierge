"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Trip, Traveler } from "@/data/types";
import { ADD_ONS } from "@/data/recommendations";

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

function emptyTraveler(): Traveler {
  return { id: crypto.randomUUID(), firstName: "", lastName: "", passport: "", dob: "" };
}

export default function CartPage() {
  const router = useRouter();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [total, setTotal] = useState(0);
  const [travelers, setTravelers] = useState<Traveler[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/trip");
    const data = await res.json();
    setTrip(data.trip);
    setTotal(data.total);
    const count = data.trip.travelersCount || 1;
    const existing: Traveler[] = data.trip.travelers ?? [];
    const filled: Traveler[] = Array.from({ length: count }, (_, i) => existing[i] ?? emptyTraveler());
    setTravelers(filled);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function updateTraveler(i: number, patch: Partial<Traveler>) {
    setTravelers((prev) => prev.map((t, idx) => (idx === i ? { ...t, ...patch } : t)));
  }

  async function save() {
    setSaving(true);
    await fetch("/api/trip", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ travelers }),
    });
    setSaving(false);
    router.push("/payment");
  }

  if (loading || !trip) return <div className="text-slate-400">Загрузка...</div>;

  if (!trip.items.length) {
    return <div className="text-slate-500">Поездка пуста. Соберите её в диалоге с ассистентом.</div>;
  }

  const allFilled = travelers.every((t) => t.firstName && t.lastName && t.passport && t.dob);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Корзина</h1>

      <div className="card">
        <div className="font-semibold mb-1">{trip.city}</div>
        <div className="text-sm text-slate-600">
          {trip.dateFrom} – {trip.dateTo} · {trip.travelersCount} путешественник(ов)
        </div>
        <div className="text-sm mt-2">Позиций в поездке: {trip.items.length}</div>
      </div>

      <div className="space-y-4">
        <h2 className="font-semibold">Данные путешественников</h2>
        {travelers.map((t, i) => (
          <div key={t.id} className="card space-y-2">
            <div className="text-sm text-slate-500">Путешественник {i + 1}</div>
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Имя"
                value={t.firstName}
                onChange={(e) => updateTraveler(i, { firstName: e.target.value })}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
              <input
                placeholder="Фамилия"
                value={t.lastName}
                onChange={(e) => updateTraveler(i, { lastName: e.target.value })}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
              <input
                placeholder="Номер паспорта"
                value={t.passport}
                onChange={(e) => updateTraveler(i, { passport: e.target.value })}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="date"
                placeholder="Дата рождения"
                value={t.dob}
                onChange={(e) => updateTraveler(i, { dob: e.target.value })}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="font-semibold mb-2">Дополнительно (заглушки)</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {ADD_ONS.map((a) => (
            <div key={a.id} className="border border-slate-200 rounded-xl p-2 text-xs text-slate-500">
              <div className="font-medium text-slate-700">{a.title}</div>
              <div>{a.description}</div>
              <div className="mt-1 font-semibold">{money(a.price)}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Не входят в итог — добавление недоступно в этом прототипе.
        </p>
      </div>

      <div className="card flex justify-between items-center">
        <div className="font-semibold">Итого к оплате</div>
        <div className="text-2xl font-bold">{money(total)}</div>
      </div>

      <button className="btn-primary w-full" disabled={!allFilled || saving} onClick={save}>
        {saving ? "Сохранение..." : "Перейти к оплате"}
      </button>
      {!allFilled && (
        <p className="text-xs text-slate-400 text-center">
          Заполните данные всех путешественников, чтобы продолжить.
        </p>
      )}
    </div>
  );
}
