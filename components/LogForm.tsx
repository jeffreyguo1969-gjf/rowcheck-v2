
import React, { useState, useRef } from 'react';
import { ExerciseType, TrainingLog } from '../types';

interface LogFormProps {
  onSubmit: (log: TrainingLog) => void;
}

const LogForm: React.FC<LogFormProps> = ({ onSubmit }) => {
  const [distance, setDistance] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<ExerciseType>(ExerciseType.LAND); // Default set to LAND
  const [comment, setComment] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!distance || isNaN(parseFloat(distance))) return;

    const newLog: TrainingLog = {
      id: Date.now().toString(),
      userId: 'me',
      userName: '我',
      userAvatar: 'https://picsum.photos/id/64/100/100',
      groupName: '', // Filled by App.tsx
      distance: parseFloat(distance),
      type,
      timestamp: new Date(date).getTime(),
      comment,
      photoUrl: photo || undefined
    };

    onSubmit(newLog);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 pb-12">
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">运动环境</label>
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setType(ExerciseType.LAND)}
            className={`py-2 text-sm font-medium rounded-lg transition-all ${
              type === ExerciseType.LAND ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            陆地
          </button>
          <button
            type="button"
            onClick={() => setType(ExerciseType.WATER)}
            className={`py-2 text-sm font-medium rounded-lg transition-all ${
              type === ExerciseType.WATER ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            水面
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">距离 (km)</label>
          <input
            type="number"
            step="0.1"
            required
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            placeholder="0.0"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">日期</label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex justify-between">
          证明照片
          <span className="font-normal text-slate-400">非必选</span>
        </label>
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="relative aspect-video w-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-100 transition-colors overflow-hidden"
        >
          {photo ? (
            <img src={photo} alt="Training proof" className="w-full h-full object-cover" />
          ) : (
            <>
              <i data-lucide="camera" className="w-8 h-8 text-slate-300 mb-2"></i>
              <span className="text-[10px] text-slate-400">点击上传打卡照片</span>
            </>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">感悟 (可选)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="今天状态如何？"
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px] text-sm"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-[0.98]"
      >
        完成打卡
      </button>
    </form>
  );
};

export default LogForm;
