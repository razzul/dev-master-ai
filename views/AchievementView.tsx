
import React from 'react';

interface AchievementProps {
  onNext: () => void;
}

const AchievementView: React.FC<AchievementProps> = ({ onNext }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-dark items-center justify-center p-6 text-center">
       <div className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-1">New Milestone Unlocked</div>
       <h1 className="text-white text-4xl font-bold tracking-tighter mb-8">NODE MASTER</h1>

       <div className="relative group w-full max-w-sm rounded-xl overflow-hidden bg-card-dark border border-primary/20 shadow-2xl mb-8">
          <div className="aspect-square bg-gradient-to-br from-[#1c1f26] to-[#0a0c10] flex items-center justify-center relative overflow-hidden p-12">
            <div className="size-48 rounded-full bg-primary/10 flex items-center justify-center border-4 border-primary/30 shadow-[0_0_50px_rgba(0,171,184,0.2)]">
               <div className="size-32 bg-primary rounded-lg rotate-45 flex items-center justify-center shadow-[0_0_30px_#00abb8]">
                 <span className="material-symbols-outlined text-6xl text-white -rotate-45">bolt</span>
               </div>
            </div>
          </div>
          <div className="p-5 space-y-4">
             <p className="text-slate-300">You've mastered these concepts. Your progress has been updated in the global architectural grid.</p>
             <div className="flex gap-3">
               <button className="flex-1 flex items-center justify-center gap-2 h-12 rounded-lg bg-primary text-white font-bold text-sm">
                 <span className="material-symbols-outlined text-lg">share</span>
                 LinkedIn
               </button>
               <button className="flex-1 h-12 rounded-lg bg-white text-black font-bold text-sm">
                 Share to X
               </button>
             </div>
          </div>
       </div>

       <button 
         onClick={onNext}
         className="w-full max-w-sm bg-slate-800 text-white h-14 rounded-xl font-bold uppercase tracking-widest hover:bg-slate-700 transition-colors"
       >
         Return to Terminal
       </button>
    </div>
  );
};

export default AchievementView;
