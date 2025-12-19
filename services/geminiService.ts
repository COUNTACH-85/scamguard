
import { GoogleGenAI } from "@google/genai";
import { ScanResult, Verdict } from "../types";

// Initialize Gemini with provided guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeContent = async (
  userId: string,
  text: string, 
  imageBase64?: string, 
  mimeType?: string
): Promise<ScanResult> => {
  try {
    const basePrompt = `
      You are a specialized Cybersecurity Analyst for an Anti-Fraud platform called ScamGuard. 
      Analyze the provided job description, email, or screenshot to detect if it is a SCAM, SUSPICIOUS, or SAFE.
      
      CRITICAL RED FLAGS:
      - Requests for "registration fees", "training costs", or "laptop insurance".
      - Unofficial contact info (WhatsApp only, Telegram recruiters).
      - Domain mismatch (e.g., "hr@google-jobs-portal.com" instead of google.com).
      - Unrealistic salaries for entry-level work.
      - Poor professional design in official-looking docs.

      You MUST return your analysis strictly as a JSON object:
      {
        "riskScore": number (0-100),
        "verdict": "SAFE" | "SUSPICIOUS" | "SCAM",
        "flags": string[],
        "reasoning": "Clear explanation for a student.",
        "companyVerification": {
          "status": "VERIFIED" | "UNKNOWN" | "IMPERSONATED",
          "details": "Evidence from your knowledge and search."
        }
      }
    `;

    const userContent = text ? `INPUT TEXT:\n"${text}"` : "Analyze the attached image for scam indicators.";
    
    const parts: any[] = [{ text: basePrompt + "\n\n" + userContent }];
    
    if (imageBase64 && mimeType) {
      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: imageBase64
        }
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Updated to latest recommended model
      contents: { parts },
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.1,
        responseMimeType: "application/json"
      },
    });

    const resultText = response.text;
    if (!resultText) throw new Error("Empty AI response");

    const analysisData = JSON.parse(resultText);

    // Extract Grounding Metadata (Sources)
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => chunk.web ? { title: chunk.web.title, uri: chunk.web.uri } : null)
      .filter((s: any) => s !== null);

    return {
      id: '', // Will be set by API service
      userId: userId,
      timestamp: Date.now(),
      inputText: text || (imageBase64 ? "[Image Analysis]" : ""),
      verdict: analysisData.verdict as Verdict,
      riskScore: analysisData.riskScore,
      flags: analysisData.flags,
      reasoning: analysisData.reasoning,
      companyVerification: analysisData.companyVerification,
      sources: sources
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      id: '',
      userId: userId,
      timestamp: Date.now(),
      inputText: text || "[Analysis Error]",
      verdict: 'SUSPICIOUS',
      riskScore: 50,
      flags: ['System Error', 'Network Timeout'],
      reasoning: "The forensic engine encountered a timeout. Proceed with caution as we couldn't verify this content against live search data.",
      companyVerification: { status: 'UNKNOWN', details: 'Analysis failed due to API constraints.' }
    };
  }
};
