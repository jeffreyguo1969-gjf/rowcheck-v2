
import React from 'react';
import { TrainingLog, ExerciseType } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  logs: TrainingLog[];
  groupName: string;
}

const Dashboard: React.FC<DashboardProps> = ({ logs, groupName }) => {
  const totalKm = logs.reduce((sum, log) => sum + log.distance, 0);

  const chartData = [...logs]
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-7)
    .map(l => ({
      date: new Date(l.timestamp).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
      distance: l.distance
    }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-100">
          <span className="text-blue-100 text-xs font-medium uppercase tracking-wider">总公里数</span>
          <div className="text-3xl font-bold mt-1">{totalKm.toFixed(1)} <span className="text-sm font-normal">km</span></div>
        </div>
        <div className="bg-slate-900 p-4 rounded-2xl text-white shadow-lg shadow-slate-200">
          <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">打卡次数</span>
          <div className="text-3xl font-bold mt-1">{logs.length} <span className="text-sm font-normal">次</span></div>
        </div>
      </div>

      <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
          <i data-lucide="users" className="w-4 h-4 text-blue-500"></i>
          小组: {groupName}
        </h3>
        <div className="h-48 w-full">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="distance" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400 text-sm italic">暂无足够数据生成图表</div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex justify-between items-center">
          最近记录
        </h3>
        {logs.length === 0 ? (
          <div className="text-center py-8 text-slate-400">还没有打卡，开始运动吧！</div>
        ) : (
          logs.slice(0, 5).map(log => (
            <div key={log.id} className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                log.type === ExerciseType.WATER ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
              }`}>
                <i data-lucide={log.type === ExerciseType.WATER ? 'waves' : 'bike'} className="w-5 h-5"></i>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-slate-900">{log.type === ExerciseType.WATER ? '水面划行' : '陆地测功仪'}</div>
                <div className="text-[11px] text-slate-500">{new Date(log.timestamp).toLocaleDateString('zh-CN')}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-slate-900">{log.distance} km</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
