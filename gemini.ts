import { GoogleGenAI } from "@google/genai";
import { BusinessCost, FinanceAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getAISuggestions(
  costs: BusinessCost[],
  analysis: FinanceAnalysis
) {
  const model = "gemini-3-flash-preview";
  const prompt = `
    As a business finance expert, analyze the following startup plan and provide 3-4 actionable suggestions.
    
    Startup Costs:
    ${costs.map(c => `- ${c.category}: $${c.amount}`).join('\n')}
    
    Financial Analysis:
    - Total Required: $${analysis.totalRequired}
    - Available Capital: $${analysis.availableCapital}
    - Funding Gap: $${analysis.gap}
    ${analysis.selectedLoan ? `- Selected Loan: ${analysis.selectedLoan.bankName} at ${analysis.selectedLoan.interestRate}% for ${analysis.selectedLoan.tenure} months` : ''}
    
    Provide suggestions in JSON format:
    Array of objects with:
    - title: string
    - advice: string
    - impact: 'low' | 'medium' | 'high'
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });
    
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
}
