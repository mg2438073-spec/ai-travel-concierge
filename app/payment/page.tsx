"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trip } from "@/data/types";

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

export default function PaymentPage() {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // card fields are purely cosmetic — no real validation/charge
  const [card, setCard] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("12/29");
  const [cvc, setCvc] = useState("123");

  useEffect(() => {
    fetch("/api/trip")
      .then((r) => r.json())
      .then((data) => {
        setTrip(data.trip);
        setTotal(data.total);
        setLoading(false);
      });
  }, []);

  async function pay() {
    setPaying(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка оплаты");
      setPaid(true);
      setTotal(data.total);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setPaying(false);
    }
  }

  if (loading || !trip) return <div className="text-slate-400">Загрузка...</div>;

  if (paid) {
    return (
      <div className="max-w-md mx-auto text-center py-12">
        <div className="text-5xl mb-4">✅</div>
        <h1 className="text-2xl font-bold mb-2">Оплата прошла</h1>
        <p className="text-slate-600 mb-1">Списано (имитация): {money(total)}</p>
        <p className="text-slate-400 text-sm mb-6">
          Это демонстрационный платёж, реальное списание средств не производилось.
        </p>
        <Link href="/my-trips" className="btn-primary inline-block">
          Перейти в «Мои поездки»
        </Link>
      </div>
    );
  }

  if (!trip.items.length) {
    return <div className="text-slate-500">Поездка пуста — нечего оплачивать.</div>;
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Оплата (имитация)</h1>

      <div className="card flex justify-between items-center">
        <div className="font-semibold">К оплате</div>
        <div className="text-2xl font-bold">{money(total)}</div>
      </div>

      <div className="card space-y-3">
        <div className="text-sm text-slate-500">Данные карты (демо)</div>
        <input
          value={card}
          onChange={(e) => setCard(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm w-full"
          placeholder="Номер карты"
        />
        <div className="flex gap-2">
          <input
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm flex-1"
            placeholder="MM/YY"
          />
          <input
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm flex-1"
            placeholder="CVC"
          />
        </div>
      </div>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <button className="btn-primary w-full" onClick={pay} disabled={paying}>
        {paying ? "Обработка..." : `Оплатить ${money(total)}`}
      </button>
      <p className="text-xs text-slate-400 text-center">
        Это имитация платежа. Реальное списание средств не производится.
      </p>
    </div>
  );
}
