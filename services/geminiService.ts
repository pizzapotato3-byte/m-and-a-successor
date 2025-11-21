export interface AssessmentParams {
  industry: string;
  years: string;
  revenue: string;
  concern: string;
}

export const assessBusinessPotential = async (params: AssessmentParams): Promise<string> => {
  try {
    // VercelのServerless Function (/api/analyze) を呼び出す
    // これによりAPIキーをフロントエンドに公開せずに済みます
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data.text || "申し訳ありません。現在診断サービスが混み合っております。";

  } catch (error) {
    console.error("Assessment Error:", error);
    return "エラーが発生しました。しばらく経ってから再度お試しください。";
  }
};