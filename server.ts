import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check API
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Protocol Endpoint using Gemini API
  app.post("/api/ai/protocol", async (req, res) => {
    const { title, type, location, zone, severity, description } = req.body || {};

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Fallback response if API key is not configured
      return res.json({
        incidentId: "INC-EVAL",
        severityScore: severity || 75,
        recommendedActions: [
          `> EVACUATE ${zone || "TARGET ZONE"} IMMEDIATE.`,
          `> DISPATCH RESPONSE TEAM TO ${location?.toUpperCase() || "LOCATION"}.`,
          `> ESTABLISH LOCAL CONTAINMENT PERIMETER.`
        ],
        hazmatRequired: severity > 70,
        evacuationRecommended: severity > 60,
        summary: `Automated protocol generated for ${type || "Emergency"} at ${location || "Zone"}.`
      });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are the AI Tactical Engine for Crisis Command Emergency Response System.
An incident has been reported:
- Title: ${title || "Emergency Event"}
- Type: ${type || "Incident"}
- Location: ${location || "Unknown"}
- Zone: ${zone || "Z-01"}
- Severity: ${severity || 70}/100
- Details: ${description || "None"}

Respond ONLY with valid JSON with this exact structure:
{
  "severityScore": number,
  "recommendedActions": [
    "> ACTION ITEM 1 IN UPPERCASE",
    "> ACTION ITEM 2 IN UPPERCASE",
    "> ACTION ITEM 3 IN UPPERCASE"
  ],
  "hazmatRequired": boolean,
  "evacuationRecommended": boolean,
  "summary": "Short 1 sentence tactical summary"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });

      const responseText = response.text || "";
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);

      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return res.json(parsed);
      } else {
        return res.json({
          severityScore: severity || 75,
          recommendedActions: [
            `> EVACUATE ${zone || "ZONE"} IMMEDIATE.`,
            `> DISPATCH DISPATCH UNITS TO ${location || "SITE"}.`,
            `> REROUTE LOCAL VENTILATION SYS-A.`
          ],
          summary: `Tactical directive evaluated for ${type}.`
        });
      }
    } catch (err: any) {
      console.error("Gemini AI protocol error:", err);
      return res.json({
        severityScore: severity || 75,
        recommendedActions: [
          `> DISPATCH IMMEDIATE FIRST RESPONDERS.`,
          `> LOCKDOWN PERIMETER GATES AT ${zone || "ZONE"}.`,
          `> ALERT REGIONAL DISPATCH HQ.`
        ],
        summary: "Fallback local protocol issued."
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Crisis Command Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
