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
        contents: `당신은 전자 부품 전문가입니다. 다음 전자 부품들의 단종 리스크(EOL, NRND 등)를 분석해주세요.
        결과는 반드시 다음 구조의 JSON 배열로 반환하세요: { "partNumber": string, "riskStatus": "low" | "medium" | "high" | "unknown", "reason": string }.
        
        주의사항:
        1. "reason" 필드는 반드시 한국어로 상세히 작성하세요.
        2. 부품의 일반적인 수명 주기와 제조사(ST, Yageo 등)의 성향을 고려하세요.
        
        분석할 부품 번호 리스트: ${uniqueParts.join(", ")}`,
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

      if (!response.text) {
        throw new Error("AI로부터 응답을 받지 못했습니다.");
      }

      const results = JSON.parse(response.text);
      res.json(results);
    } catch (error: any) {
      console.error("AI Analysis Error Detail:", error);
      
      // Provide more user-friendly error messages
      let message = "분석 중 오류가 발생했습니다.";
      if (error.message?.includes("429")) {
        message = "AI 서비스 할당량이 초과되었습니다. 잠시 후 다시 시도해주세요.";
      } else if (error.message?.includes("404")) {
        message = "요청한 AI 모델을 찾을 수 없습니다. 관리자에게 문의하세요.";
      } else {
        message = `오류: ${error.message}`;
      }
      
      res.status(500).json({ error: message });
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
