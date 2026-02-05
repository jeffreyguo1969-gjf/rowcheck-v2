
import React, { useState } from 'react';

interface SettingsProps {
  groupName: string;
  setGroupName: (name: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ groupName, setGroupName }) => {
  const [tempName, setTempName] = useState(groupName);

  const handleSave = () => {
    if (tempName.trim()) {
      setGroupName(tempName.trim());
      alert('小组切换成功！');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
        <h2 className="text-lg font-bold text-slate-900 mb-4">个人设置</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">我的昵称</label>
            <input
              type="text"
              disabled
              value="我"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-400 cursor-not-allowed"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">当前小组</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder="输入小组名称..."
                className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl text-sm"
              >
                加入
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 italic">输入相同的小组名字即可与队友一起排行</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <i data-lucide="info" className="w-4 h-4 text-slate-400"></i>
          关于 RowCheck
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          RowCheck 是一款专为赛艇爱好者设计的打卡工具。无论你在水面驰骋还是在测功仪上挥汗如雨，这里都能见证你的每一公里。支持多小组自由切换，快邀请你的队友加入吧！
        </p>
      </div>
    </div>
  );
};

export default Settings;
