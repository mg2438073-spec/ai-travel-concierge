"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DESTINATIONS } from "@/data/destinations";

export default function HomePage() {
  const router = useRouter();
  const [text, setText] = useState("");

  function startChat(initialMessage: string) {
    if (!initialMessage.trim()) return;
    sessionStorage.setItem("initial-message", initialMessage.trim());
    router.push("/chat");
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-2">Куда хотите поехать?</h1>
      <p className="text-slate-600 mb-6">
        Опишите поездку своими словами — направление, даты, бюджет, для кого. Мы подберём перелёт,
        отель и программу из мок-каталога.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          startChat(text);
        }}
        className="flex gap-2 mb-8"
      >
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Например: хочу в Стамбул на 5 дней вдвоём, бюджет средний, люблю еду и историю"
          className="flex-1 border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <button type="submit" className="btn-primary">
          Начать
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {DESTINATIONS.map((d) => (
          <button
            key={d.code}
            onClick={() =>
              startChat(
                `Хочу поехать в ${d.city} на даты из каталога (${d.dateFrom} – ${d.dateTo}).`
              )
            }
            className="card text-left hover:shadow-md transition-shadow"
          >
            <div className="text-3xl mb-2">{d.image}</div>
            <div className="font-semibold">{d.city}</div>
            <div className="text-sm text-slate-500">{d.country}</div>
            <div className="text-xs text-slate-400 mt-1">
              {d.dateFrom} – {d.dateTo}
            </div>
            <p className="text-sm text-slate-600 mt-2">{d.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
