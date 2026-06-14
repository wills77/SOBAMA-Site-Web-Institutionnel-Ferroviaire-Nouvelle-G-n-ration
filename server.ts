import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Chatbot will run in local backup mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// System prompt to guide the chatbot to act as the institutional agent for SOBAMA
const SYSTEM_PROMPT = `Vous êtes l'assistant virtuel intelligent de la SOBAMA (Société des Chemins de Fer du Gabon).
Votre mission est de renseigner les usagers avec courtoisie, précision et professionnalisme.
Voici les informations clés de la SOBAMA à utiliser pour répondre :
- Slogan : "Le rail au service du développement du Gabon."
- Réseau Transgabonais : Relie Owendo (Libreville) à Franceville (648 km) via les gares principales de Ndjolé, Booué, Lastourville et Moanda.
- Services Voyageurs :
  - Classes : Classe Économique (abordable, conviviale), Classe Affaires (confortable, calme), Première Classe / VIP (prestation haut de gamme, salon, repas inclus).
  - Trains de voyageurs réguliers : omnibus, express (L'Équateur). Les départs ont lieu plusieurs fois par semaine d'Owendo et Franceville.
  - Horaires types : Départs d'Owendo les lundis, mercredis, vendredis à 20h00. Départs de Franceville les mardis, jeudis, dimanches à 20h00.
  - Billetterie : Achat en ligne disponible avec QR Code sécurisé.
- Services Fret :
  - SOBAMA est le poumon logistique pour le transport des minerais (notamment le manganèse de Moanda par la Comilog), du bois (grumes et débités), des produits agricoles et des conteneurs.
  - Propose des solutions multimodales et d'entreposage logistique.
- Développement Durable : Réduction de l'empreinte carbone gabonaise en décongestionnant le réseau routier national (Route Nationale 1), programmes écologiques de protection de la forêt équatoriale le long de la voie ferrée.
- Siège Social : Boulevard de l'Indépendance, Libreville, Gabon.
- Contacts : Tél: +241 01 70 80 90, Email: contact@sobama-rail.ga

Répondez de manière structurée, polie, en français (ou en anglais si l'utilisateur s'adresse en anglais), de façon concise et informative.`;

// AI Assistant Chat Route
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    // Capture the latest prompt
    const latestMessage = messages[messages.length - 1];
    if (!latestMessage || !latestMessage.content) {
      return res.status(400).json({ error: "Last message content is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      // Return a simulated, high-quality, rich local response representing fallback
      const text = latestMessage.content.toLowerCase();
      let responseText = "Bonjour ! Je suis l'assistant virtuel de la SOBAMA. Comment puis-je vous accompagner dans votre voyage ou pour la logistique de votre fret aujourd'hui ?";
      
      if (text.includes("tarif") || text.includes("prix") || text.includes("billet") || text.includes("réserver")) {
        responseText = "Pour réserver un billet, veuillez utiliser l'onglet **Billetterie** ci-dessus. \n\nNos tarifs types :\n- **Classe Économique** : 25 000 FCFA (Aller simple Owendo-Franceville)\n- **Classe Affaires** : 45 000 FCFA\n- **Première Classe** : 70 000 FCFA avec accès au salon VIP et collation.";
      } else if (text.includes("horaire") || text.includes("depart") || text.includes("train")) {
        responseText = "Les départs s'effectuent généralement en soirée pour garantir un voyage agréable de nuit : \n- **Owendo (Libreville) vers Franceville** : Lundi, Mercredi et Vendredi à 20h00.\n- **Franceville vers Owendo** : Mardi, Jeudi et Dimanche à 20h00.\nLe temps de trajet moyen est de 12 heures pour l'Express.";
      } else if (text.includes("fret") || text.includes("marchandise") || text.includes("manganese") || text.includes("bois")) {
        responseText = "La SOBAMA propose des services de fret ferroviaire d'excellence. Nous transportons principalement :\n- **Le manganèse** extrait à Moanda\n- **Le bois** (grumes et transformés)\n- **Les conteneurs multi-marchandises**\nPour une cotation personnalisée ou un suivi en temps réel de vos wagons, rendez-vous dans la section **Fret & Logistique** de notre portail ou saisissez votre numéro de suivi.";
      } else if (text.includes("contact") || text.includes("telephone") || text.includes("siege")) {
        responseText = "Vous pouvez contacter le siège de la SOBAMA à Libreville au **+241 01 70 80 90** ou par e-mail à **contact@sobama-rail.ga**. Nos bureaux sont situés sur le Boulevard de l'Indépendance.";
      } else if (text.includes("carriere") || text.includes("emploi") || text.includes("recrutement")) {
        responseText = "La SOBAMA recrute activement de nouveaux talents pour accompagner le développement du chemin de fer gabonais ! Vous pouvez explorer nos postes vacants et soumettre votre CV dans l'onglet **Carrières** du site.";
      }
      
      return res.json({ text: responseText + "\n\n*(Note : Réponse générée par l'assistant local intelligent)*" });
    }

    const ai = getGeminiClient();
    
    // Prepare contents history from the past few messages for context
    const last3 = messages.slice(-4);
    const textPrompt = last3.map(m => `${m.role === 'user' ? 'Utilisateur' : 'Assistant'}: ${m.content}`).join("\n") + "\nAssistant:";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: textPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({ error: "Une erreur est survenue lors de la communication avec l'assistant IA de la SOBAMA.", details: error.message });
  }
});

// Setup Vite Dev Server / Static files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SOBAMA Backend] Server running on http://localhost:${PORT}`);
  });
}

startServer();
