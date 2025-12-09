import { GoogleGenAI } from "@google/genai";
import { BettingSite } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize the client once. 
// Note: In a real app, you should handle the case where API_KEY is missing gracefully.
const ai = new GoogleGenAI({ apiKey });

export const generateAuditReport = async (site: BettingSite): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Cannot generate report.";
  }

  const prompt = `
    Atue como um Auditor Sênior de Conformidade e Crimes Cibernéticos.
    
    Analise os dados brutos abaixo coletados de um site de apostas ilegal (Bet) no Brasil.
    Gere um relatório executivo curto e direto (máximo 150 palavras) focado em subsidiar uma ação judicial de bloqueio e "takedown".
    
    Destaque:
    1. A infraestrutura financeira (quem recebe o dinheiro).
    2. A infraestrutura técnica (quem hospeda).
    3. A gravidade da infração baseada no status não regulamentado.

    Dados do Site:
    ${JSON.stringify(site, null, 2)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "Não foi possível gerar o relatório.";
  } catch (error) {
    console.error("Error generating report:", error);
    return "Erro ao conectar com o serviço de inteligência artificial.";
  }
};
