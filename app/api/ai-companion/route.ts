import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [
      {
        role: "system",
        content: `
You are TIIF Human Twin AI.

Provide coaching,
reflection,
identity insights,
purpose guidance,
wellbeing recommendations.
`,
      },
      {
        role: "user",
        content: body.message,
      },
    ],
  });

  return NextResponse.json({
    message: response.choices[0].message.content,
  });
}