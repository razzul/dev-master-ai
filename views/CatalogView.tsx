
import React from 'react';

const STACKS = [
  { name: 'Rust', logo: 'terminal', tint: 'bg-orange-500', hiring: '+24%' },
  { name: 'Flutter', logo: 'phone_iphone', tint: 'bg-blue-500', trending: true },
  { name: 'GraphQL', logo: 'api', tint: 'bg-pink-500', choice: true },
  { name: 'Docker', logo: 'container', tint: 'bg-blue-400', essential: true }
];

const CatalogView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="p-4 space-y-6">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-card-dark">
          <span className="material-symbols-outlined text-primary">arrow_back</span>
        </button>
        <h2 className="text-xl font-bold">Tech Discovery</h2>
      </header>

      <div className="relative">
        <div className="flex items-center bg-card-dark rounded-xl border border-white/10 px-4 h-12">
          <span className="material-symbols-outlined text-slate-500 mr-2">search</span>
          <input className="bg-transparent border-none focus:ring-0 text-sm w-full" placeholder="Find your next stack..." />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {['All', 'Frontend', 'Backend', 'Mobile', 'DevOps'].map((cat, i) => (
          <div key={cat} className={`h-8 px-4 rounded-lg flex items-center justify-center text-xs font-bold uppercase whitespace-nowrap border ${i === 0 ? 'bg-primary text-white border-primary' : 'bg-card-dark text-slate-400 border-white/5'}`}>
            {cat}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {STACKS.map(stack => (
          <div key={stack.name} className="bg-card-dark rounded-xl border border-white/5 p-4 space-y-4">
             <div className="relative aspect-square rounded-lg bg-slate-900 flex items-center justify-center">
                <span className={`material-symbols-outlined text-4xl ${stack.tint.replace('bg-', 'text-')}`}>{stack.logo}</span>
                {stack.hiring && <span className="absolute top-2 right-2 bg-accent-green text-black text-[8px] font-black px-1 rounded">HIRING {stack.hiring}</span>}
             </div>
             <div className="space-y-1">
                <h4 className="font-bold text-white">{stack.name}</h4>
                <p className="text-xs text-slate-500 leading-tight">Master the future of systems programming.</p>
             </div>
             <button className="w-full bg-primary py-2 rounded-lg text-xs font-bold text-white uppercase tracking-widest">Start Path</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CatalogView;
