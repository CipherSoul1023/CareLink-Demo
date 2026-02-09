
import { GoogleGenAI, Type } from "@google/genai";
import { TimelineEntry, AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeHealthEntry = async (
  currentEntry: { imageUrl: string; notes: string; painLevel: number },
  previousEntries: TimelineEntry[]
): Promise<AnalysisResult> => {
  const model = "gemini-3-flash-preview";
  
  // Extract base64 data from the data URL
  const base64Data = currentEntry.imageUrl.split(',')[1];
  
  const currentPart = {
    inlineData: {
      mimeType: "image/png",
      data: base64Data
    }
  };

  // We can include a limited set of historical context
  const historyParts = previousEntries.slice(-2).map((entry, index) => {
    return {
      text: `Historical Entry ${index + 1} (${new Date(entry.timestamp).toLocaleDateString()}): 
      Notes: ${entry.notes}, 
      Pain Level: ${entry.painLevel}/10, 
      Previous Observation: ${entry.analysis?.doctorSummary || 'None'}`
    };
  });

  const prompt = `
    You are an AI medical assistant for a service called CareLink.
    Analyze this wound or skin condition image alongside patient notes: "${currentEntry.notes}" and pain level ${currentEntry.painLevel}/10.
    
    CRITICAL RULES:
    1. DO NOT diagnose any specific medical condition.
    2. DO NOT prescribe or suggest treatments.
    3. FOCUS strictly on objective visual observations and comparisons with previous entries.
    
    Identify:
    - Coloration changes (e.g., redness, discoloration).
    - Texture/Size changes (based on provided context).
    - Overall trend compared to previous entries (if available).
    
    Output Format (JSON):
    - doctorSummary: A professional, medical-toned summary for a healthcare provider. Focus on visual facts.
    - patientExplanation: A clear, compassionate, non-technical explanation for the patient.
    - trend: One of: 'improving', 'worsening', 'stable', or 'initial' (if no history).
    - keyObservations: An array of 3-4 bullet points highlighting specific visual features.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        currentPart,
        ...historyParts,
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          doctorSummary: { type: Type.STRING },
          patientExplanation: { type: Type.STRING },
          trend: { 
            type: Type.STRING,
            enum: ['improving', 'worsening', 'stable', 'initial']
          },
          keyObservations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["doctorSummary", "patientExplanation", "trend", "keyObservations"]
      }
    }
  });

  const result = JSON.parse(response.text);
  return result as AnalysisResult;
};
