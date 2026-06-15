"use client";

import { useEffect, useRef, useState } from "react";
import { ChatMessage } from "@/data/types";
import ResultCards from "@/components/Chat/ResultCards";

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Привет! Я помогу собрать поездку из мок-каталога (Стамбул, Тбилиси или Дубай). Расскажите, куда хотите поехать, на сколько человек и что для вас важно — а я подберу перелёт, отель и программу.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initial = sessionStorage.getItem("initial-message");
    if (initial) {
      sessionStorage.removeItem("initial-message");
      send(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    setError(null);
    const userMessage: ChatMessage = { role: "user", content: text.trim() };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка ассистента");

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply, cards: data.cards },
      ]);
    } catch (e: any) {
      setError(e.message ?? "Что-то пошло не так");
    } finally {
      setLoading(false);
    }
  }

  function handleAdd(type: string, refId: string, title: string) {
    const labels: Record<string, string> = {
      flight: "рейс",
      hotel: "отель",
      restaurant: "ресторан",
      sight: "место",
      event: "событие",
    };
    send(`Добавь, пожалуйста, в поездку ${labels[type] ?? type} «${title}» (id: ${refId}).`);
  }

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-3xl mx-auto">
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div className={m.role === "user" ? "max-w-[80%]" : "max-w-full w-full"}>
              <div
                className={
                  m.role === "user"
                    ? "bg-brand-500 text-white rounded-2xl px-4 py-2 inline-block"
                    : "bg-white border border-slate-200 rounded-2xl px-4 py-2 inline-block"
                }
              >
                <p className="whitespace-pre-wrap text-sm">{m.content}</p>
              </div>
              {m.cards && <ResultCards cards={m.cards} onAdd={handleAdd} />}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2 text-sm text-slate-400">
              Печатает...
            </div>
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-2 text-sm">
            {error}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 border-t border-slate-200 pt-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Напишите сообщение..."
          className="flex-1 border border-slate-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          Отправить
        </button>
      </form>
    </div>
  );
}
