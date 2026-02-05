
import React, { useState, useEffect, useMemo } from 'react';
import { ViewType, TrainingLog, ExerciseType, UserStats, RankPeriod } from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import LogForm from './components/LogForm';
import Leaderboard from './components/Leaderboard';
import CoachAI from './components/CoachAI';
import Settings from './components/Settings';

const INITIAL_LOGS: TrainingLog[] = [
  { id: '1', userId: 'me', userName: '我', userAvatar: 'https://picsum.photos/id/64/100/100', groupName: '海燕赛艇队', distance: 5.2, type: ExerciseType.WATER, timestamp: Date.now() - 86400000 * 2 },
  { id: '2', userId: 'user2', userName: '张三', userAvatar: 'https://picsum.photos/id/101/100/100', groupName: '海燕赛艇队', distance: 10.0, type: ExerciseType.LAND, timestamp: Date.now() - 86400000 * 1 },
  { id: '3', userId: 'user3', userName: '李四', userAvatar: 'https://picsum.photos/id/201/100/100', groupName: '海燕赛艇队', distance: 8.5, type: ExerciseType.WATER, timestamp: Date.now() - 3600000 },
  { id: '4', userId: 'user4', userName: '王五', userAvatar: 'https://picsum.photos/id/150/100/100', groupName: '晨曦俱乐部', distance: 12.0, type: ExerciseType.WATER, timestamp: Date.now() - 4000000 },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('DASHBOARD');
  const [groupName, setGroupName] = useState(() => localStorage.getItem('row_group') || '海燕赛艇队');
  const [logs, setLogs] = useState<TrainingLog[]>(() => {
    const saved = localStorage.getItem('rowing_logs');
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  useEffect(() => {
    localStorage.setItem('rowing_logs', JSON.stringify(logs));
    localStorage.setItem('row_group', groupName);
    const win = window as any;
    if (win.lucide) win.lucide.createIcons();
  }, [logs, currentView, groupName]);

  const addLog = (newLog: TrainingLog) => {
    // Inject current group name
    const logWithGroup = { ...newLog, groupName };
    setLogs(prev => [logWithGroup, ...prev]);
    setCurrentView('DASHBOARD');
  };

  // Filter logs for the current group
  const groupLogs = useMemo(() => logs.filter(l => l.groupName === groupName), [logs, groupName]);

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-white shadow-xl relative">
      <header className="px-6 py-8 pb-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <i data-lucide="anchor" className="w-5 h-5"></i>
              </span>
              RowCheck
            </h1>
            <p className="text-slate-500 text-sm mt-1">划出属于你的每一公里</p>
          </div>
          <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold border border-blue-100">
            {groupName}
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 pb-24 overflow-y-auto">
        {currentView === 'DASHBOARD' && <Dashboard logs={groupLogs.filter(l => l.userId === 'me')} groupName={groupName} />}
        {currentView === 'LOG' && <LogForm onSubmit={addLog} />}
        {/* Pass ALL logs to leaderboard, let it handle the Group vs Global filtering via local state if needed, or pass based on scope */}
        {/* For simplicity within Leaderboard, let's pass either groupLogs or logs depending on its state. 
            Actually, the simplest is to pass ALL logs and the current group name to Leaderboard. */}
        {currentView === 'RANKING' && <LeaderboardWrapper logs={logs} currentGroup={groupName} />}
        {currentView === 'COACH' && <CoachAI logs={groupLogs.filter(l => l.userId === 'me')} />}
        {currentView === 'SETTINGS' && <Settings groupName={groupName} setGroupName={setGroupName} />}
      </main>

      <Navigation currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

// Internal wrapper to manage logs passed to Leaderboard based on its internal scope would be complex.
// Let's modify Leaderboard to accept both and a prop for current group.
// Actually, easier to just pass ALL logs to Leaderboard and let it filter.
const LeaderboardWrapper: React.FC<{logs: TrainingLog[], currentGroup: string}> = ({logs, currentGroup}) => {
  // We'll update Leaderboard.tsx to handle this logic internally
  return <Leaderboard logs={logs} currentGroup={currentGroup} />;
}

export default App;
