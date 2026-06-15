"use client";

import Link from "next/link";
import { Trip, TripItem } from "@/data/types";

const TYPE_LABEL: Record<string, string> = {
  flight: "Перелёт",
  hotel: "Отель",
  restaurant: "Ресторан",
  sight: "Достопримечательность",
  event: "Событие",
  esim: "eSIM",
  insurance: "Страховка",
  car: "Аренда авто",
};

function money(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

export default function TripSummary({
  trip,
  total,
  onRemove,
}: {
  trip: Trip;
  total: number;
  onRemove?: (itemId: string) => void;
}) {
  if (!trip.items.length) {
    return (
      <div className="card text-center text-slate-500">
        Поездка пока пуста. Перейдите в{" "}
        <Link href="/chat" className="text-brand-600 underline">
          диалог с ассистентом
        </Link>{" "}
        , чтобы начать подбор.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-bold mb-1">{trip.city ?? "Поездка"}</h2>
        <div className="text-sm text-slate-600">
          {trip.dateFrom} – {trip.dateTo} · {trip.travelersCount} путешественник(ов)
        </div>
        <div className={`mt-2 inline-block text-xs px-2 py-0.5 rounded-full ${
          trip.status === "paid" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"
        }`}>
          {trip.status === "paid" ? "Оплачено" : "Черновик"}
        </div>
      </div>

      <div className="space-y-2">
        {trip.items.map((item) => (
          <ItemRow key={item.id} item={item} trip={trip} onRemove={onRemove} />
        ))}
      </div>

      <div className="card flex justify-between items-center">
        <div className="font-semibold">Итого</div>
        <div className="text-2xl font-bold">{money(total)}</div>
      </div>

      <div className="flex gap-3">
        <Link href="/plan" className="btn-secondary flex-1 text-center">
          Дневной план
        </Link>
        <Link href="/cart" className="btn-primary flex-1 text-center">
          В корзину
        </Link>
      </div>
    </div>
  );
}

function ItemRow({
  item,
  trip,
  onRemove,
}: {
  item: TripItem;
  trip: Trip;
  onRemove?: (itemId: string) => void;
}) {
  const displayPrice = item.type === "flight" ? item.price * (trip.travelersCount || 1) : item.price;
  return (
    <div className="card flex items-center justify-between gap-3">
      <div className="flex-1">
        <div className="text-xs text-slate-400">{TYPE_LABEL[item.type] ?? item.type}</div>
        <Link href={`/trip/${item.id}`} className="font-medium hover:underline">
          {item.title}
        </Link>
        {item.subtitle && <div className="text-sm text-slate-500">{item.subtitle}</div>}
        {item.day && (
          <div className="text-xs text-slate-400 mt-1">
            {item.day}
            {item.time ? ` · ${item.time}` : ""}
          </div>
        )}
      </div>
      <div className="text-right">
        <div className="font-semibold">{money(displayPrice)}</div>
        {onRemove && (
          <button onClick={() => onRemove(item.id)} className="text-xs text-red-500 hover:underline mt-1">
            Удалить
          </button>
        )}
      </div>
    </div>
  );
}
