
import React from 'react';

interface AuthProps {
  onLogin: () => void;
}

const AuthView: React.FC<AuthProps> = ({ onLogin }) => {
  return (
    <div className="relative flex-1 flex flex-col items-center px-6 pt-12 w-full max-w-md mx-auto">
      <div className="absolute inset-0 code-pattern pointer-events-none"></div>
      
      <div className="w-full mb-8 relative">
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/20 rounded-full blur-[60px]"></div>
        <div className="w-full h-40 rounded-xl overflow-hidden glass-panel flex items-center justify-center relative border-primary/20 border">
          <div className="text-6xl font-bold text-primary/30 select-none">&lt;/&gt;</div>
          <div className="absolute bottom-4 left-4 flex gap-2">
            <div className="h-2 w-8 bg-primary rounded-full"></div>
            <div className="h-2 w-2 bg-primary/40 rounded-full"></div>
            <div className="h-2 w-2 bg-primary/40 rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="text-center mb-10 z-10">
        <h1 className="text-white tracking-tight text-4xl font-bold leading-tight mb-2">
          Master your next stack.
        </h1>
        <p className="text-slate-400 text-sm font-normal leading-relaxed max-w-[280px] mx-auto">
          AI-powered personalized learning for the modern software engineer.
        </p>
      </div>

      <div className="w-full space-y-4 z-10">
        <button onClick={onLogin} className="flex items-center justify-center gap-3 w-full h-14 rounded-xl bg-slate-800 text-white border border-slate-700 hover:border-primary transition-colors font-medium">
          <img alt="Github" className="w-5 h-5" src="https://picsum.photos/seed/github/20/20"/>
          <span>Authenticate via GitHub</span>
        </button>
        <button onClick={onLogin} className="flex items-center justify-center gap-3 w-full h-14 rounded-xl bg-slate-800 text-white border border-slate-700 hover:border-primary transition-colors font-medium">
          <img alt="Google" className="w-5 h-5" src="https://picsum.photos/seed/google/20/20"/>
          <span>Authenticate via Google</span>
        </button>
        
        <div className="flex items-center py-4">
          <div className="flex-1 h-px bg-slate-800"></div>
          <span className="px-4 text-xs font-bold text-slate-500 tracking-widest uppercase">Or use email</span>
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        <div className="space-y-4">
          <input className="w-full h-14 bg-slate-900/50 border-slate-800 rounded-xl px-5 text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="git@developer.io" type="email"/>
          <input className="w-full h-14 bg-slate-900/50 border-slate-800 rounded-xl px-5 text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="••••••••" type="password"/>
          <button onClick={onLogin} className="flex w-full h-14 items-center justify-center rounded-xl bg-primary text-white text-base font-bold leading-normal tracking-wider hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,171,184,0.3)]">
            DEPLOY SESSION
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthView;
