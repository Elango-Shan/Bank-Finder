import { GoogleGenAI, Type } from "@google/genai";
import { BankDetail } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const findBankDetails = async (bankName: string, branchName: string): Promise<BankDetail[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Find the IFSC code, MICR code, and address details for the following bank query:
      Bank Name: ${bankName}
      Branch Name or Location: ${branchName}

      Provide a list of matches. If the branch name is generic (like a city name), provide the main branches in that city (up to 5).
      Ensure the IFSC code follows the standard format (4 letters, 0, 6 alphanumeric).
      If MICR is not available, use "N/A".
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              ifsc: { type: Type.STRING, description: "The 11-character IFSC code." },
              micr: { type: Type.STRING, description: "The 9-digit MICR code or N/A." },
              bankName: { type: Type.STRING, description: "Full name of the bank." },
              branchName: { type: Type.STRING, description: "Name of the branch." },
              address: { type: Type.STRING, description: "Full postal address of the branch." },
              city: { type: Type.STRING, description: "City where the branch is located." },
              state: { type: Type.STRING, description: "State where the branch is located." },
              contact: { type: Type.STRING, description: "Contact number if available, else N/A." }
            },
            required: ["ifsc", "bankName", "branchName", "address", "city", "state"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as BankDetail[];
    }
    return [];
  } catch (error) {
    console.error("Error fetching bank details:", error);
    throw new Error("Failed to fetch bank details. Please try again.");
  }
};