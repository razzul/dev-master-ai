
import React from 'react';
import { UserProfile, LearningTrack } from '../types';

interface DashProps {
  user: UserProfile;
  tracks: LearningTrack[];
  onOpenTrack: (id: string) => void;
}

const DashboardView: React.FC<DashProps> = ({ user, tracks, onOpenTrack }) => {
  return (
    <div className="p-4 space-y-6">
      <nav className="flex items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full border-2 border-primary p-0.5 overflow-hidden">
            <img src={user.avatar} className="w-full h-full rounded-full" alt="avatar" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-white uppercase leading-none">{user.name}</h2>
            <span className="text-[10px] text-primary font-bold tracking-[0.1em]">{user.rank}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="size-10 flex items-center justify-center rounded-lg bg-card-dark text-slate-400">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
        </div>
      </nav>

      <div className="flex gap-3">
        <div className="flex-1 p-4 rounded-xl bg-card-dark border border-border-dark flex flex-col gap-1">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="material-symbols-outlined text-accent-green text-sm">local_fire_department</span>
            <span className="text-xs font-medium uppercase tracking-wider">Streak</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{user.streak}</span>
            <span className="text-xs text-accent-green font-bold">DAYS</span>
          </div>
        </div>
        <div className="flex-1 p-4 rounded-xl bg-card-dark border border-border-dark flex flex-col gap-1">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
            <span className="text-xs font-medium uppercase tracking-wider">Level</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{user.level}</span>
            <span className="text-xs text-primary font-bold">EXP+15%</span>
          </div>
        </div>
      </div>

      <section className="space-y-3">
        <h3 className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase px-1">Active Objective</h3>
        <div className="relative overflow-hidden rounded-2xl bg-slate-900 border border-white/10 p-6 group cursor-pointer" onClick={() => onOpenTrack(tracks[0].id)}>
          <div className="absolute inset-0 code-pattern pointer-events-none opacity-20"></div>
          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-2 py-1 rounded bg-primary/20 text-primary text-[10px] font-bold tracking-widest border border-primary/30 uppercase">DAILY TASK</span>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                <span className="material-symbols-outlined text-sm">schedule</span> 14h left
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-bold text-white leading-snug">Master Concurrency in {tracks[0].technology}</h4>
              <p className="text-sm text-slate-400 truncate">Deep dive into worker pools and channel synchronization.</p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <span className="text-accent-green font-bold text-sm">+250 XP</span>
                <span className="size-1 rounded-full bg-slate-700"></span>
                <span className="text-slate-400 text-xs">Medium</span>
              </div>
              <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-bold text-sm transition-all shadow-lg shadow-primary/20">
                START
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">Learning Paths</h3>
          <button className="text-xs font-bold text-primary uppercase">View All</button>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {tracks.map(track => (
            <div 
              key={track.id} 
              onClick={() => onOpenTrack(track.id)}
              className="flex items-center p-4 rounded-xl bg-card-dark border border-border-dark gap-4 cursor-pointer hover:border-primary transition-colors"
            >
              <div className="relative size-14 flex-shrink-0">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                  <path className="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                  <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={`${track.progress}, 100`} strokeLinecap="round" strokeWidth="3"></path>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold">{track.progress}%</div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-white truncate">{track.name}</h4>
                <p className="text-xs text-slate-400">{track.etaDays} days remaining</p>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DashboardView;
