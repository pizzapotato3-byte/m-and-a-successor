import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from "@google/genai";

// サーバー側で実行されるため、ここでAPIキーを使っても安全です
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method Not Allowed' });
  }

  if (!ai) {
    return response.status(500).json({ error: "Server API Key configuration missing." });
  }

  const { industry, years, revenue, concern } = request.body;

  try {
    const prompt = `
      あなたは中小企業の事業承継・M&Aの心優しい専門家です。
      以下の情報を持つ高齢の経営者が、廃業か売却かで迷っています。
      
      業種: ${industry}
      創業年数: ${years}年
      年商: ${revenue}
      現在の悩み: ${concern}

      この経営者に対し、以下の構成で励ましとアドバイスを行ってください。
      専門用語は避け、非常に丁寧で安心感のある口調（です・ます調）で書いてください。
      
      1. まずは長年の経営への敬意を表す言葉（1文）。
      2. 廃業ではなく「会社を譲渡（売却）」することの具体的なメリットを、この業種や状況に合わせて2つ提示してください。
      3. 最後に、まずは無料査定を受けてみるよう優しく背中を押してください。
      
      文字数は全体で300文字程度に収めてください。
    `;

    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.status(200).json({ text: result.text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return response.status(500).json({ error: "Failed to generate content" });
  }
}