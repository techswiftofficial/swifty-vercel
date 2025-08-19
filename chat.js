// api/chat.js — Vercel Serverless Function for Swifty
// Uses OpenAI Responses API via official JS SDK.
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function corsHeaders(origin = "*") {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Vary": "Origin"
  };
}

export async function OPTIONS(request) {
  const origin = request.headers.get("origin") || "*";
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(request) {
  const origin = request.headers.get("origin") || "*";
  const headers = { ...corsHeaders(origin), "Content-Type": "application/json" };
  try {
    const body = await request.json().catch(() => ({}));
    const message = body.message;
    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

    if (!message || typeof message !== "string") {
      return new Response(JSON.stringify({ error: "message (string) is required" }), { status: 400, headers });
    }

    const response = await client.responses.create({
      model,
      input: message,
    });

    const reply = response.output_text || "Sorry, no response.";
    return new Response(JSON.stringify({ reply }), { status: 200, headers });
  } catch (err) {
    console.error("Swifty error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers });
  }
}
