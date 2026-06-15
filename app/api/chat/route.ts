import { NextRequest, NextResponse } from "next/server";
import { runAssistant } from "@/lib/anthropic";
import { ChatMessage } from "@/data/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = body.messages ?? [];

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "messages is required" }, { status: 400 });
    }

    const { reply, cards } = await runAssistant(messages);
    return NextResponse.json({ reply, cards });
  } catch (err: any) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      { error: err?.message ?? "Internal error" },
      { status: 500 }
    );
  }
}
