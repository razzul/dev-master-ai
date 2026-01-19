
import React, { useState } from 'react';
import { LearningTask } from '../types';
import { evaluateCode } from '../services/geminiService';

interface EvalProps {
  task: LearningTask;
  onComplete: (xp: number) => void;
  onBack: () => void;
}

const EvaluationView: React.FC<EvalProps> = ({ task, onComplete, onBack }) => {
  const [code, setCode] = useState(task.evaluation.starterCode);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const handleSubmit = async () => {
    setIsEvaluating(true);
    setFeedback(null);
    try {
      const result = await evaluateCode(task, code);
      if (result.passed) {
        onComplete(task.xpReward);
      } else {
        setFeedback(result.feedback);
        setError(true);
      }
    } catch (e) {
      console.error(e);
      setFeedback("Failed to evaluate code. Check connection.");
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-background-dark border-b border-white/10 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="material-symbols-outlined text-white">arrow_back_ios</button>
          <h2 className="text-white text-lg font-bold tracking-tight">Technical Evaluation</h2>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
          <span className="material-symbols-outlined text-primary text-sm">timer</span>
          <span className="text-sm font-medium tabular-nums">15:00</span>
        </div>
      </header>

      <main className="flex-1 p-4 pb-32 space-y-6">
        <section className="bg-white/5 rounded-xl border border-white/10 p-5">
          <h3 className="text-white text-xl font-bold mb-3">{task.title}</h3>
          <p className="text-white/80 text-sm mb-4 leading-relaxed">
            {task.evaluation.question}
          </p>
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span>
            <p className="text-white/70 text-sm font-medium">Difficulty: {task.difficulty}</p>
          </div>
        </section>

        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-slate-900 shadow-inner">
          <div className="px-4 py-2 bg-slate-800 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="size-2 rounded-full bg-red-500"></div>
              <div className="size-2 rounded-full bg-yellow-500"></div>
              <div className="size-2 rounded-full bg-green-500"></div>
            </div>
            <span className="text-[10px] font-mono text-white/40 italic">main.dev</span>
          </div>
          <textarea 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-64 bg-slate-900 border-none focus:ring-0 text-white font-mono text-sm p-4 resize-none"
            spellCheck={false}
          />
        </div>

        {feedback && (
          <div className={`p-4 rounded-xl border ${error ? 'bg-red-500/10 border-red-500/50' : 'bg-green-500/10 border-green-500/50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-sm">{error ? 'error' : 'auto_awesome'}</span>
              <span className="text-sm font-bold uppercase tracking-wider">AI Review Feedback</span>
            </div>
            <p className="text-sm text-white/80">{feedback}</p>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 inset-x-0 p-4 bg-gradient-to-t from-background-dark pb-8">
        <button 
          onClick={handleSubmit}
          disabled={isEvaluating}
          className="w-full bg-primary hover:bg-primary/90 text-white h-14 rounded-xl flex items-center justify-center gap-3 shadow-2xl disabled:opacity-50 transition-all"
        >
          <span className="material-symbols-outlined">{isEvaluating ? 'refresh' : 'psychology'}</span>
          <span className="font-bold text-lg">{isEvaluating ? 'Evaluating...' : 'Submit for AI Review'}</span>
        </button>
      </footer>
    </div>
  );
};

export default EvaluationView;
