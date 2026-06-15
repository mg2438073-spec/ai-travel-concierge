import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT, TOOL_DEFINITIONS } from "@/lib/system-prompt";
import { TOOL_HANDLERS } from "@/lib/tools";
import { ChatMessage, ResultCard } from "@/data/types";

const MODEL = "claude-sonnet-4-5-20250929";
const MAX_TOOL_ROUNDS = 6;

function getClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY не задан. Создайте .env.local с ANTHROPIC_API_KEY=sk-ant-..."
    );
  }
  return new Anthropic({ apiKey });
}

function cardFromToolResult(toolName: string, result: any): ResultCard[] {
  const cards: ResultCard[] = [];
  if (!result || result.error) return cards;

  switch (toolName) {
    case "search_flights":
      if (result.flights?.length) cards.push({ kind: "flight", items: result.flights });
      break;
    case "search_hotels":
      if (result.hotels?.length) cards.push({ kind: "hotel", items: result.hotels });
      break;
    case "get_recommendations":
      if (result.restaurants?.length) cards.push({ kind: "restaurant", items: result.restaurants });
      if (result.sights?.length) cards.push({ kind: "sight", items: result.sights });
      break;
    case "get_events":
      if (result.events?.length) cards.push({ kind: "event", items: result.events });
      break;
    case "add_to_trip":
    case "remove_from_trip":
    case "get_trip":
    case "set_travelers_count":
      if (result.trip) cards.push({ kind: "trip_summary", items: [result.trip] });
      break;
  }
  return cards;
}

export async function runAssistant(
  history: ChatMessage[]
): Promise<{ reply: string; cards: ResultCard[] }> {
  const client = getClient();

  const messages: Anthropic.Messages.MessageParam[] = history.map((m) => ({
    role: m.role,
    content: m.content,
  }));

  const allCards: ResultCard[] = [];
  let finalText = "";

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      tools: TOOL_DEFINITIONS as Anthropic.Messages.Tool[],
      messages,
    });

    const textParts = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text);
    if (textParts.length) finalText = textParts.join("\n");

    const toolUses = response.content.filter(
      (b): b is Anthropic.ToolUseBlock => b.type === "tool_use"
    );

    if (toolUses.length === 0 || response.stop_reason !== "tool_use") {
      break;
    }

    // Append assistant message (with tool_use blocks) to the running conversation
    messages.push({ role: "assistant", content: response.content });

    const toolResults: Anthropic.Messages.ToolResultBlockParam[] = [];
    for (const toolUse of toolUses) {
      const handler = TOOL_HANDLERS[toolUse.name];
      let result: any;
      try {
        result = handler ? handler(toolUse.input) : { error: `Unknown tool: ${toolUse.name}` };
      } catch (err: any) {
        result = { error: err?.message ?? "Tool execution error" };
      }
      allCards.push(...cardFromToolResult(toolUse.name, result));
      toolResults.push({
        type: "tool_result",
        tool_use_id: toolUse.id,
        content: JSON.stringify(result),
      });
    }

    messages.push({ role: "user", content: toolResults });
  }

  // de-duplicate trip_summary cards, keep only the last one
  const tripSummaries = allCards.filter((c) => c.kind === "trip_summary");
  const otherCards = allCards.filter((c) => c.kind !== "trip_summary");
  const finalCards =
    tripSummaries.length > 0
      ? [...otherCards, tripSummaries[tripSummaries.length - 1]]
      : otherCards;

  return { reply: finalText || "Готово.", cards: finalCards };
}
