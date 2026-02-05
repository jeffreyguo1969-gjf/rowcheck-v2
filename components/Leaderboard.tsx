
import React, { useState, useMemo } from 'react';
import { TrainingLog, UserStats, RankPeriod, ExerciseType } from '../types';

interface LeaderboardProps {
  logs: TrainingLog[];
  currentGroup?: string;
}

type RankingScope = 'GROUP' | 'GLOBAL';

const Leaderboard: React.FC<LeaderboardProps> = ({ logs, currentGroup }) => {
  const [period, setPeriod] = useState<RankPeriod>('WEEK');
  const [scope, setScope] = useState<RankingScope>('GROUP');

  const filteredStats = useMemo(() => {
    const now = Date.now();
    let threshold = 0;
    
    if (period === 'WEEK') threshold = now - (7 * 24 * 60 * 60 * 1000);
    else if (period === 'MONTH') threshold = now - (30 * 24 * 60 * 60 * 1000);
    else if (period === 'YEAR') threshold = now - (365 * 24 * 60 * 60 * 1000);

    const stats: Record<string, UserStats> = {};
    
    const relevantLogs = scope === 'GROUP' 
      ? logs.filter(log => log.groupName === currentGroup)
      : logs;

    relevantLogs.filter(log => log.timestamp >= threshold).forEach(log => {
      if (!stats[log.userId]) {
        stats[log.userId] = {
          userId: log.userId,
          userName: log.userName,
          userAvatar: log.userAvatar,
          totalDistance: 0,
          waterDistance: 0,
          landDistance: 0,
          lastActive: 0
        };
      }
      stats[log.userId].totalDistance += log.distance;
      if (log.type === ExerciseType.WATER) stats[log.userId].waterDistance += log.distance;
      else stats[log.userId].landDistance += log.distance;
      if (log.timestamp > stats[log.userId].lastActive) stats[log.userId].lastActive = log.timestamp;
    });

    return Object.values(stats).sort((a, b) => b.totalDistance - a.totalDistance);
  }, [logs, period, scope, currentGroup]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-lg font-bold text-slate-900">
            {scope === 'GROUP' ? `小组排行榜` : '总英雄榜'}
          </h2>
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 shadow-sm">
             <button 
               onClick={() => setScope('GROUP')}
               className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${scope === 'GROUP' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               本组
             </button>
             <button 
               onClick={() => setScope('GLOBAL')}
               className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${scope === 'GLOBAL' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               总排名
             </button>
          </div>
        </div>
        
        <div className="flex p-1 bg-slate-100 rounded-xl">
          {(['WEEK', 'MONTH', 'YEAR'] as RankPeriod[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                period === p ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'
              }`}
            >
              {p === 'WEEK' ? '本周' : p === 'MONTH' ? '本月' : '本年'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredStats.length === 0 ? (
          <div className="text-center py-12 text-slate-400 italic">该时段暂无数据</div>
        ) : (
          filteredStats.map((user, index) => {
            const isTop3 = index < 3;
            const rankColors = ['text-yellow-500', 'text-slate-400', 'text-amber-600'];
            
            return (
              <div key={user.userId} className="flex items-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm transition-transform hover:scale-[1.01]">
                <div className={`w-8 font-black text-lg mr-2 text-center ${isTop3 ? rankColors[index] : 'text-slate-300'}`}>
                  {index + 1}
                </div>
                <img src={user.userAvatar} alt={user.userName} className="w-12 h-12 rounded-full mr-4 border-2 border-white shadow-sm" />
                <div className="flex-1">
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-1">
                    {user.userName}
                    {user.userId === 'me' && <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 rounded uppercase">我</span>}
                  </div>
                  <div className="flex gap-3 mt-1 text-[10px] text-slate-400">
                    <span className="flex items-center gap-0.5"><i data-lucide="waves" className="w-2 h-2"></i> {user.waterDistance.toFixed(1)}</span>
                    <span className="flex items-center gap-0.5"><i data-lucide="bike" className="w-2 h-2"></i> {user.landDistance.toFixed(1)}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-black text-slate-900 leading-none">{user.totalDistance.toFixed(1)}</div>
                  <div className="text-[10px] text-slate-400 mt-1 uppercase font-medium">km</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
