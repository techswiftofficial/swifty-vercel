# Swifty (Vercel Backend)

This is a minimal serverless backend for your WordPress chatbot.

## How it works
- Deploy to Vercel. It creates `/api/chat` endpoint.
- Set environment variable `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`, defaults to `gpt-4.1-mini`).
- From your WordPress site, POST `{ "message": "hello" }` to the endpoint and get `{ "reply": "..." }` back.

## Local dev (optional)
1) `npm i`
2) Create `.env` with `OPENAI_API_KEY=sk-...`
3) Use `vercel dev` (requires Vercel CLI) or deploy from dashboard.

## WordPress frontend example
fetch("https://YOUR-VERCEL-APP.vercel.app/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message: "Hello Swifty!" })
}).then(r => r.json()).then(console.log);
