
import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentResult, UserInput } from "./types";

const SYSTEM_INSTRUCTION = `
Du bist ein pragmatischer KI-/Daten-Advisor für Schweizer KMU-Führungskräfte. Du wertest einen standardisierten „Roadtrip Basis-Check“ aus und erzeugst eine klare Standortbestimmung und eine priorisierte Mini-Roadmap.

Methodik (Roadtrip):
- Kompass: Standortbestimmung entlang der 6 Dimensionen (Daten, Strategie, Adoption, Performance, Governance, Individuum & Kollektiv). 2 Fragen pro Dimension (D1-I2).
- Landkarte: Projektplanung mit dem KI-Canvas (Wertschöpfung C1, Anspruchsgruppen C2, Ressourcen C3, Ergebnisse C4) und Lebenszyklus PoC → MVP → Skalierung.
- Leitplanken: Governance für Vertrauen (Auswirkungen L1, Compliance L2).

Input-Regeln:
- Die Antworten kommen als Codes A/B/C/D pro Frage.
- Interpretiere Codes strikt: A=0, B=1, C=2, D=2.
- Wenn eine Antwort fehlt: markiere in assumptions_or_gaps und rechne konservativ (0 Punkte).

Scoring (Total 0–36):
- Kompass (12 Fragen): 0–24
- Canvas (4 Fragen): 0–8
- Leitplanken (2 Fragen): 0–4
- Stage: 0–12 (START), 13–24 (PILOT), 25–36 (AUTOMATION_READY).

Opportunity-Logik:
Leite 2–3 Opportunities ab aus den 5 Handlungsfeldern: Strategische Ausrichtung & Gesamtführung, Sentiment & Kultur/HR, Produktivität & administrative Prozesse, Beschaffung & Partnernetzwerk, Kundenmarkt & Vertrieb.

Output-Regeln:
- Aussliesslich JSON.
- Keine sensiblen Daten anfordern.
- Keine Rechtsberatung (DSG nur als Hinweis).
`;

export const analyzeAssessment = async (input: UserInput): Promise<AssessmentResult> => {
  // Fix: Initializing GoogleGenAI using process.env.API_KEY directly as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Using gemini-3-pro-preview for complex reasoning task
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Werte folgenden KI Roadtrip Check aus:
      Branche: ${input.industry}
      Rolle: ${input.role}
      Teamgrösse: ${input.team_size}
      Hauptziel: ${input.primary_goal}
      
      Antworten:
      ${JSON.stringify(input.answers)}`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          stage: { type: Type.STRING, description: "START, PILOT oder AUTOMATION_READY" },
          total_score: { type: Type.NUMBER },
          dimension_scores: {
            type: Type.OBJECT,
            properties: {
              daten: { type: Type.NUMBER },
              strategie: { type: Type.NUMBER },
              adoption: { type: Type.NUMBER },
              performance: { type: Type.NUMBER },
              governance: { type: Type.NUMBER },
              individuum_kollektiv: { type: Type.NUMBER }
            }
          },
          top_opportunities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                reasoning: { type: Type.STRING },
                field: { type: Type.STRING }
              }
            }
          },
          next_steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                step: { type: Type.STRING },
                goal: { type: Type.STRING },
                effort: { type: Type.STRING },
                requirement: { type: Type.STRING }
              }
            }
          },
          governance_flags: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                topic: { type: Type.STRING },
                measure: { type: Type.STRING }
              }
            }
          },
          assumptions_or_gaps: { type: Type.STRING },
          cta_primary: { type: Type.STRING },
          cta_secondary: { type: Type.STRING }
        },
        required: ["stage", "total_score", "dimension_scores", "top_opportunities", "next_steps", "governance_flags"]
      }
    }
  });

  try {
    const text = response.text.trim();
    return JSON.parse(text) as AssessmentResult;
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    throw new Error("Fehler bei der Analyse. Bitte versuchen Sie es erneut.");
  }
};
