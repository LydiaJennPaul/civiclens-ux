export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = req.headers["x-api-key"] || process.env.XAI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      mode: "demo",
      message: "No API key provided. Enter an xAI API key (BYOK) to run a live vision audit.",
    });
  }

  const { imageBase64, fileName } = req.body || {};
  if (!imageBase64) {
    return res.status(400).json({ error: "Missing imageBase64 in request body." });
  }

  const systemPrompt = `You are CivicLens UX, an accessibility and plain-language auditor for public-service and mobile UI screens.
Analyze the uploaded screenshot and return ONLY valid JSON (no markdown fences, no commentary) matching this exact schema:
{
  "id": "custom-audit",
  "label": "short label",
  "screen_title": "detected screen title",
  "overall_score": 0-100 number,
  "reading_grade_estimate": number,
  "summary": "2-sentence UX & accessibility summary",
  "wcag_contrast_issues": [
    {
      "id": "c1",
      "element": "short name",
      "wcag_criterion": "1.4.3 or 1.4.11",
      "severity": "critical|high|medium|low",
      "estimated_contrast_ratio": "e.g. 2.4:1",
      "needs_dom_verification": true,
      "issue": "what is wrong",
      "recommended_fix": "concrete hex/CSS fix",
      "bbox": { "x": 0-90, "y": 0-90, "width": 10-95, "height": 5-40 }
    }
  ],
  "form_friction_issues": [
    {
      "id": "f1",
      "element": "short name",
      "category": "tap_target_size|missing_or_weak_label|field_overload|error_prevention",
      "severity": "critical|high|medium|low",
      "cognitive_load_note": "why it creates friction",
      "recommended_fix": "concrete UX fix",
      "bbox": { "x": 0-90, "y": 0-90, "width": 10-95, "height": 5-40 }
    }
  ],
  "plain_language_rewrites": [
    {
      "id": "p1",
      "location": "where on screen",
      "original_text": "exact jargon/label from screenshot",
      "rewritten_text": "plain English rewrite",
      "localized_rewrite": "natural plain Tamil (தமிழ்) rewrite",
      "why_it_helps": "brief reason",
      "preserves_legal_meaning": true
    }
  ],
  "persona_impact": [
    {
      "persona": "first_time_smartphone_user|low_vision_screen_reader_user|rushed_commuter",
      "top_blocker": "specific blocker on this screen",
      "quick_win": "actionable fix"
    }
  ],
  "handoff_actions": [
    {
      "owner": "ux_designer|frontend_dev|content_writer",
      "action": "specific task",
      "estimated_effort": "quick_win|medium"
    }
  ]
}
Keep bounding boxes (bbox) as percentages (0-100) relative to the screenshot dimensions. Include 2-3 contrast issues, 2-3 form friction issues, 2 plain-language rewrites with Tamil, all 3 personas, and 3 handoff actions.`;

  try {
    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-2-vision-1212",
        temperature: 0.2,
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Audit this uploaded UI screenshot (${fileName || "screen.png"}) and return the JSON object only.`,
              },
              {
                type: "image_url",
                image_url: { url: imageBase64 },
              },
            ],
          },
        ],
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "Upstream vision API error",
      });
    }

    const raw = data?.choices?.[0]?.message?.content || "";
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    const audit = JSON.parse(cleaned);
    return res.status(200).json({ mode: "live", audit });
  } catch (err) {
    return res.status(500).json({
      error: "Vision audit failed",
      details: err.message,
    });
  }
}
