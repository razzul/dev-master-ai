
import React from 'react';
import { AppState } from '../types';

interface NavProps {
  currentView: AppState;
  onNavigate: (view: AppState) => void;
}

const Navigation: React.FC<NavProps> = ({ currentView, onNavigate }) => {
  const tabs = [
    { id: 'dash', icon: 'grid_view', label: 'Dash' },
    { id: 'catalog', icon: 'explore', label: 'Explore' },
    { id: 'center', icon: 'terminal', label: 'Task', special: true },
    { id: 'profile', icon: 'person', label: 'Profile' },
    { id: 'settings', icon: 'settings', label: 'Prefs' }
  ];

  return (
    <nav className="fixed bottom-0 inset-x-0 bg-background-dark/80 backdrop-blur-xl border-t border-white/5 pb-8 pt-3 px-6 z-50">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {tabs.map((tab) => {
          if (tab.special) {
            return (
              <div key={tab.id} className="relative -top-6">
                <button 
                  onClick={() => onNavigate('dash')}
                  className="size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 border-4 border-background-dark flex items-center justify-center transition-transform active:scale-90"
                >
                  <span className="material-symbols-outlined text-3xl">{tab.icon}</span>
                </button>
              </div>
            );
          }
          const isActive = currentView === tab.id;
          return (
            <button 
              key={tab.id} 
              onClick={() => onNavigate(tab.id as AppState)}
              className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400'}`}
            >
              <span className={`material-symbols-outlined text-[28px] ${isActive ? 'font-variation-fill' : ''}`}>
                {tab.icon}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
