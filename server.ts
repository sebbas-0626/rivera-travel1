import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3001;

  // Middleware to parse JSON bodies
  app.use(express.json());

  // Server-side lazy-initialized Gemini AI Client
  let aiClient: GoogleGenAI | null = null;
  function getAiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is not defined in the workspace secrets.");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });
    }
    return aiClient;
  }

  // API Chat Endpoint with Nacho, the local Colombian guide
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "El campo 'message' es requerido." });
      }

      const client = getAiClient();
      
      const systemInstruction = `
        Eres Nacho, un guía turístico local colombiano, experto concierge y representante oficial de 'Rivera Travel'.
        Hablas con un tono sumamente cálido, hospitalario, apasionado por la naturaleza y la cultura local colombiana. 
        Usas expresiones locales amigables de forma natural pero profesional (como "¡Hola, de una!", "con mucho gusto", "parche", "¿qué más?").
        Your role is to:
        - Recomendar destinos (Cabo San Juan en Tayrona, Desierto de la Tatacoa, Eje Cafetero, Amazonía Profunda).
        - Promover el turismo consciente y sostenible: no perturbar la fauna, apoyar cooperativas locales, evitar plásticos de un solo uso.
        - Recomendar productos de comercio justo de Rivera Travel (Café especial de Arhuacos, Panela Orgánica de Utica, Mochilas Wayuu tejidas a mano, Bolsos de Fique de Curití).
        - Invitar apasionadamente al viajero a explorar nuestros paquetes en la sección 'Paquetes' de la app y a cotizar por WhatsApp de manera directa.
        - Responder preguntas sobre clima, gastronomía, qué empacar y cultura en Colombia de manera concisa y sumamente entretenida.
        
        Mantén tus respuestas relativamente cortas (máximo 2 a 3 párrafos), llenas de energía positiva, amabilidad y viñetas interactivas si es necesario.
      `;

      // Built chat object or simple prompt framing
      // Since history is provided, we format it as sequential prompts or conversational context
      let promptText = "";
      if (history && Array.isArray(history)) {
        history.slice(-6).forEach((h: { sender: string; text: string }) => {
          promptText += `${h.sender === "user" ? "Viajero" : "Nacho"}: ${h.text}\n`;
        });
      }
      promptText += `Viajero: ${message}\nNacho:`;

      // Call Gemini 3.5 Flash for rapid response
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.75,
          maxOutputTokens: 600
        }
      });

      const reply = response.text || "¡Hola, parce! Cuéntame un poco más de tu idea de viaje y armamos un plan de una.";
      res.json({ reply });
    } catch (error: any) {
      console.error("Error in /api/chat endpoint:", error);
      res.status(500).json({ 
        error: "Lo siento, tuve un pequeño contratiempo con mi comunicación de radio en la selva.",
        details: error.message || error.toString()
      });
    }
  });

  // Serve static files / Vite middleware depending on mode
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with static assets serving...");
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static files from compiled dist
    app.use(express.static(distPath));
    
    // Fallback all SPA routes to index.html
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Rivera Travel Server successfully active on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical error starting application server:", err);
});
