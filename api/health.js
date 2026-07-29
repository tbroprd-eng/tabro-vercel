// api/health.js
// GET /api/health — frontend polls this for the ONLINE/OFFLINE badge

export default function handler(req, res) {
  // CORS headers so this can be called from another site's iframe
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGINS || "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (!process.env.OPENROUTER_API_KEY) {
    return res.status(500).json({ ok: false, reason: "missing_api_key" });
  }

  res.status(200).json({
    ok: true,
    model: process.env.OPENROUTER_MODEL || "openai/gpt-oss-20b",
  });
}
