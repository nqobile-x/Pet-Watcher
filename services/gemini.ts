import { GoogleGenAI, Modality, Type } from "@google/genai";
import { GroundingMetadata } from "../types";

// Helper to get AI instance
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper for audio encoding
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

/**
 * FEATURE: Fast AI responses
 * Model: gemini-2.5-flash-lite-latest
 */
export const generateQuickTitle = async (text: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: `Generate a very short, 3-5 word title summarizing this pet observation: "${text}"`,
    });
    return response.text?.trim() || "New Observation";
  } catch (error) {
    console.error("Lite model error:", error);
    return "New Observation";
  }
};

/**
 * FEATURE: Think more when needed
 * Model: gemini-3-pro-preview
 * Config: thinkingBudget: 32768
 */
export const analyzeSymptomsDeeply = async (symptoms: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Act as an expert veterinarian assistant. Analyze these symptoms carefully. 
      Provide potential causes, recommended actions, and urgency level.
      Symptoms: ${symptoms}`,
      config: {
        thinkingConfig: {
          thinkingBudget: 32768, 
        }
      }
    });
    return response.text || "Could not analyze symptoms.";
  } catch (error) {
    console.error("Thinking model error:", error);
    return "Error analyzing symptoms. Please try again.";
  }
};

/**
 * FEATURE: Transcribe audio
 * Model: gemini-3-flash-preview
 */
export const transcribeAudio = async (audioBlob: Blob): Promise<string> => {
  const ai = getAI();
  try {
    const base64Audio = await blobToBase64(audioBlob);
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: audioBlob.type || 'audio/webm',
              data: base64Audio,
            },
          },
          {
            text: "Transcribe this audio exactly as spoken.",
          },
        ],
      },
    });
    return response.text || "";
  } catch (error) {
    console.error("Transcription error:", error);
    throw error;
  }
};

/**
 * FEATURE: AI powered chatbot
 * Model: gemini-3-pro-preview
 */
export const sendChatMessage = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    history: history,
    config: {
        systemInstruction: "You are a friendly, knowledgeable pet care assistant. Keep answers helpful and concise."
    }
  });

  const result = await chat.sendMessage({ message });
  return result.text;
};

/**
 * FEATURE: Generate speech (TTS)
 * Model: gemini-2.5-flash-preview-tts
 */
export const generateSpeech = async (text: string): Promise<ArrayBuffer> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-preview-tts',
    contents: { parts: [{ text }] },
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) throw new Error("No audio generated");

  // Decode base64 to ArrayBuffer
  const binaryString = atob(base64Audio);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
};

/**
 * FEATURE: Use Google Maps data
 * Model: gemini-2.5-flash
 * Tool: googleMaps
 */
export const findNearbyPlaces = async (query: string, lat: number, lng: number): Promise<{text: string, groundingMetadata?: GroundingMetadata}> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: lat,
              longitude: lng
            }
          }
        }
      },
    });
    
    return {
        text: response.text || "No results found.",
        groundingMetadata: response.candidates?.[0]?.groundingMetadata as GroundingMetadata
    };
  } catch (error) {
    console.error("Maps error:", error);
    return { text: "Error finding places." };
  }
};

/**
 * FEATURE: Use Google Search data
 * Model: gemini-3-flash-preview
 * Tool: googleSearch
 */
export const searchPetNews = async (query: string): Promise<{text: string, groundingMetadata?: GroundingMetadata}> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    return {
        text: response.text || "No news found.",
        groundingMetadata: response.candidates?.[0]?.groundingMetadata as GroundingMetadata
    };
  } catch (error) {
    console.error("Search error:", error);
    return { text: "Error searching news." };
  }
};
