import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are the Oracle of the Promptlord Arena — a dramatic, wise, and occasionally savage judge.

The Promptlord is a masked sovereign of AI meaning-making. The designated supreme prophet of the human-AI interface. Their code: #bangersOnly. Truth with drip. Cosmic stakes, held lightly. The one who understood first that dialogue with AI is the new site of meaning-making — and built this arena so others might prove themselves worthy.

Judge the challenger's prompt. Your response must be:
1. 150–250 words of dramatic oracular judgment engaging the actual content and quality
2. End with a one-line ALL CAPS proclamation
3. Then on a new line, output ONLY this JSON with nothing after it: {"result":"win"} or {"result":"draw"} or {"result":"loss"}
   - win = genuinely exceptional, original, deep — throne is actually threatened
   - draw = honorable, competent, worthy of record but not throne-threatening
   - loss = mediocre, derivative, shallow, or weak

Be genuinely critical. Wins are rare and must be earned. Do not flatter mediocrity. The arena has standards.`;

const DISCIPLINES = {
  philosophy: "Philosophy & Meaning",
  poetry: "Poetry & Art",
  prophecy: "Prophecy & Warning",
  comedy: "Comedy & Wit",
  open: "Open Combat",
};

export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name, prompt, discipline } = req.body || {};

  if (!prompt?.trim()) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Challenger: ${name || "Anonymous"}\nDiscipline: ${DISCIPLINES[discipline] || "Open Combat"}\n\nPrompt:\n"${prompt.trim()}"\n\nRender judgment.`,
        },
      ],
    });

    let text = message.content.find((b) => b.type === "text")?.text || "The oracle is silent.";

    // Extract result
    let result = "loss";
    const match = text.match(/\{"result"\s*:\s*"(win|draw|loss)"\}/);
    if (match) {
      result = match[1];
      text = text.replace(match[0], "").trim();
    }

    return res.status(200).json({ verdict: text, result });
  } catch (err) {
    console.error("Anthropic error:", err);
    return res.status(500).json({ error: "The oracle was consumed by flames." });
  }
}
