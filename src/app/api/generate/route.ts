import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { programName, impactStoryType, anonymizationLevel, tone, keyMessage } = await req.json();

  const prompt = `You are an expert nonprofit communications writer specializing in ethical, dignified beneficiary storytelling. Generate a powerful, ethical beneficiary case study based on:

Program: ${programName || "N/A"}
Story Type: ${impactStoryType || "Individual Transformation"}
Anonymization Level: ${anonymizationLevel || "Initials only"}
Tone: ${tone || "Hopeful but Realistic"}
Key Message: ${keyMessage || "N/A"}

Write a complete, publication-ready beneficiary case study including:
1. Story Title (compelling, human)
2. The Person Before (setting, challenges, the "before" state — specific and vivid)
3. The Turning Point (how they encountered the program / organization)
4. The Journey (what happened during program participation — specific, real, not generic)
5. The Transformation (measurable and qualitative outcomes — what actually changed)
6. The Person Today (the "after" state — hopeful, dignified, real)
7. Their Words (a brief quote that captures the emotional journey — appropriate to anonymization level)
8. Organization Note (brief org context about the program)
9. Ethical Storytelling Note (disclosure that story is shared with consent, how anonymization was handled)

Tone guidance: ${tone || "Hopeful but Realistic"} — humanizing, dignified, specific. Avoid savior narratives. Center the beneficiary's agency.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
