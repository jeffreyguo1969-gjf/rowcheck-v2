
import React, { useState, useEffect } from 'react';
import { TrainingLog } from '../types';
import { getTrainingInsight } from '../services/geminiService';

interface CoachAIProps {
  logs: TrainingLog[];
}

const CoachAI: React.FC<CoachAIProps> = ({ logs }) => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchInsight() {
      setLoading(true);
      const text = await getTrainingInsight(logs);
      setInsight(text);
      setLoading(false);
      
      // Fix: cast window to any to access the lucide global object provided by the environment
      const win = window as any;
      if (win.lucide) {
        win.lucide.createIcons();
      }
    }
    fetchInsight();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl text-white shadow-xl">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h2 className="text-xl font-bold">AI 教练</h2>
            <p className="text-blue-100 text-xs">基于您的打卡数据为您量身定制</p>
          </div>
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
            <i data-lucide="brain-circuit" className="w-7 h-7"></i>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm min-h-[200px] relative overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full py-12 space-y-4">
            <div className="w-8 h-8 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-slate-400 text-sm animate-pulse">教练正在分析您的训练报告...</p>
          </div>
        ) : (
          <div className="prose prose-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
            {insight}
            <div className="mt-6 flex items-center gap-2 text-[10px] text-slate-400 border-t border-slate-50 pt-4">
              <i data-lucide="info" className="w-3 h-3"></i>
              分析基于最近 {logs.length} 次打卡记录
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
          <div className="text-emerald-600 mb-2">
            <i data-lucide="check-circle" className="w-5 h-5"></i>
          </div>
          <div className="text-xs font-bold text-emerald-900">体能评估</div>
          <div className="text-[10px] text-emerald-700 mt-1">您的陆地测功仪表现非常稳定。</div>
        </div>
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
          <div className="text-amber-600 mb-2">
            <i data-lucide="zap" className="w-5 h-5"></i>
          </div>
          <div className="text-xs font-bold text-amber-900">核心建议</div>
          <div className="text-[10px] text-amber-700">增加低强度的长距离有氧训练。</div>
        </div>
      </div>
    </div>
  );
};

export default CoachAI;
