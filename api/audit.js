export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const apiKey = req.headers["x-api-key"] || process.env.XAI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ mode: "demo", message: "No API key provided; use Demo Mode." });
  }
  try {
    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: "Proxy request failed", details: err.message });
  }
}
