
import React from 'react';
import { UserProfile } from '../types';

const ProfileView: React.FC<{ user: UserProfile, onBack: () => void }> = ({ user, onBack }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md p-4 flex items-center justify-between border-b border-white/5">
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-white text-lg font-bold">Developer Console</h2>
        <div className="size-10"></div>
      </header>

      <div className="p-6 flex flex-col items-center gap-6">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"></div>
          <div className="relative min-h-32 w-32 rounded-full border-2 border-primary ring-4 ring-primary/10 overflow-hidden">
             <img src={user.avatar} className="w-full h-full object-cover" alt="avatar" />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-background-dark text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest shadow-lg">
            PRO Member
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-white text-3xl font-bold tracking-tight">{user.name}</h1>
          <p className="text-primary/70 text-sm font-medium tracking-wide">Lvl {user.level} • {user.rank}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="p-5 rounded-xl bg-card-dark border border-white/5 flex flex-col gap-1">
             <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">Tech Mastered</span>
             <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">128</span>
                <span className="text-accent-green text-xs font-bold">+12</span>
             </div>
          </div>
          <div className="p-5 rounded-xl bg-card-dark border border-white/5 flex flex-col gap-1">
             <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">Current Streak</span>
             <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-white">{user.streak}</span>
                <span className="material-symbols-outlined text-orange-500">local_fire_department</span>
             </div>
          </div>
          <div className="p-5 rounded-xl bg-card-dark border border-white/5 col-span-2 flex justify-between items-center">
             <div>
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">Global Ranking</span>
                <div className="text-2xl font-bold text-white">#{user.globalRank} <span className="text-primary text-sm font-normal">/ 850k</span></div>
             </div>
             <div className="size-12 rounded-full border-2 border-primary/20 flex items-center justify-center relative">
                <span className="text-[10px] font-bold text-primary">TOP 1%</span>
             </div>
          </div>
        </div>

        <div className="w-full space-y-4">
           <h3 className="text-white text-xl font-bold">Skill Distribution</h3>
           <div className="aspect-square w-full rounded-2xl bg-card-dark border border-white/10 p-8 flex items-center justify-center overflow-hidden">
             {/* Radar chart placeholder */}
             <div className="relative size-full">
                <div className="absolute inset-0 opacity-10 border-2 border-white rounded-full"></div>
                <div className="absolute inset-0 opacity-20 border-2 border-white rounded-full scale-75"></div>
                <div className="absolute inset-0 opacity-30 border-2 border-white rounded-full scale-50"></div>
                <div className="size-full flex items-center justify-center">
                   <div className="size-3/4 bg-primary/20 border-2 border-primary rounded-lg rotate-12 flex items-center justify-center">
                      <span className="material-symbols-outlined text-4xl text-primary opacity-50">analytics</span>
                   </div>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] font-bold">BACKEND</div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] font-bold">FRONTEND</div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] font-bold">AI/ML</div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 text-[10px] font-bold">DEVOPS</div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
