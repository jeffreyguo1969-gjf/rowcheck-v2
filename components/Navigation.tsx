
import React from 'react';
import { ViewType } from '../types';

interface NavProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Navigation: React.FC<NavProps> = ({ currentView, setView }) => {
  const tabs = [
    { id: 'DASHBOARD', icon: 'LayoutDashboard', label: '概览' },
    { id: 'LOG', icon: 'PlusCircle', label: '打卡' },
    { id: 'RANKING', icon: 'Trophy', label: '排行' },
    { id: 'COACH', icon: 'BrainCircuit', label: 'AI教练' },
    { id: 'SETTINGS', icon: 'Settings', label: '设置' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 pb-6 pt-3 flex justify-between items-center z-50">
      {tabs.map((tab) => {
        const isActive = currentView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setView(tab.id as ViewType)}
            className={`flex flex-col items-center space-y-1 transition-colors flex-1 ${
              isActive ? 'text-blue-600' : 'text-slate-400'
            }`}
          >
            <i data-lucide={tab.icon} className={`w-5 h-5 ${isActive ? 'fill-blue-50' : ''}`}></i>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
