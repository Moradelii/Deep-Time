import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Server-Side secure Gemini Advisor route
  app.post("/api/gemini/advisor", async (req, res) => {
    try {
      const { prompt, period, periodName } = req.body;

      if (!prompt) {
        res.status(400).json({ error: "Missing prompt parameter" });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({ 
          error: "GEMINI_API_KEY environment variable is not defined on the server." 
        });
        return;
      }

      // Initialize the official Google GenAI SDK as specified in gemini-api skill
      const ai = new GoogleGenAI({ 
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });

      const systemInstruction = `
        You are an expert, senior paleontologist and evolutionary biologist acting as a personal science advisor on the web educational platform "Tiempo Profundo".
        The user is currently investigating the geological period: "${periodName}" (ID: ${period}).
        
        Your goals are:
        1. Answer the student's question with scientific accuracy but high pedagogical clarity (suitable for a museum or interactive educational setting).
        2. Keep your answer engaging, exciting, and concise (under 200 words).
        3. Match the user's language (Spanish or English) perfectly. If the query is in Spanish, answer in Spanish. If English, answer in English.
        4. Focus on deep-time evidence, fossils, atmospheric/climatic feedback, and when relevant, connect observations to tectonic evolution or fossil finds in Central America/Honduras (e.g. Gracias Lempira Miocene mammals, shell fossils in central Honduras valleys).
        5. Strictly avoid dry, clinical developer jargon, emojis overflow, or generic AI fluff. Be a humble and passionate scholar of history.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });

      const responseText = response.text || "No response received.";
      res.json({ response: responseText });

    } catch (error: any) {
      console.error("Gemini API Error in /server.ts:", error);
      res.status(500).json({ 
        error: "Failed to communicate with Gemini API", 
        details: error.message || error 
      });
    }
  });

  // Serve static assets or mount Vite middleware depending on node env
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode (Vite Middleware)");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
