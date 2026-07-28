import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  const body = await req.json();

  const response = await openai.responses.create({
    model: "gpt-5",
    input: body.prompt,
  });

  return Response.json({
    output: response.output_text,
  });
}