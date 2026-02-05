
import { GoogleGenAI, Type } from "@google/genai";
import { TrainingLog } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTrainingInsight(logs: TrainingLog[]) {
  if (logs.length === 0) return "还没有打卡记录，快去开始你的第一次赛艇训练吧！";

  const summary = logs.map(l => ({
    date: new Date(l.timestamp).toLocaleDateString(),
    dist: l.distance,
    type: l.type
  }));

  const prompt = `
    作为一名资深赛艇教练，请分析以下最近的训练数据并给出简短的建议（150字以内）：
    ${JSON.stringify(summary)}
    
    请重点评价：
    1. 训练频率
    2. 水上与陆地（测功仪）的平衡
    3. 进步趋势
    
    使用亲切、专业的语气。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text || "无法获取AI建议。";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI 教练目前正在休息，请稍后再试。";
  }
}
