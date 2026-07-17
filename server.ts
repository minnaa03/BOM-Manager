import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini API Initialization
  const ai = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY!,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route: Risk Analysis
  app.post("/api/analyze-risk", async (req, res) => {
    try {
      const { items } = req.body;
      if (!items || !Array.isArray(items)) {
        return res.status(400).json({ error: "Invalid items" });
      }

      // To save tokens and time, we'll only analyze unique part numbers
      const uniqueParts = [...new Set(items.map((item: any) => item.partNumber))].slice(0, 20); // Limit to 20 per request for MVP

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Analyze the following electronic components for obsolescence risk (EOL/NRND). 
        Return a JSON array of objects with { "partNumber": string, "riskStatus": "low" | "medium" | "high" | "unknown", "reason": string }.
        
        Parts: ${uniqueParts.join(", ")}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                partNumber: { type: Type.STRING },
                riskStatus: { type: Type.STRING, enum: ["low", "medium", "high", "unknown"] },
                reason: { type: Type.STRING },
              },
              required: ["partNumber", "riskStatus", "reason"],
            },
          },
        },
      });

      const results = JSON.parse(response.text);
      res.json(results);
    } catch (error: any) {
      console.error("AI Analysis Error:", error);
      res.status(500).json({ error: error.message });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
