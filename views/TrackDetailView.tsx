
import React, { useState, useEffect } from 'react';
import { LearningTrack, LearningTask, Difficulty } from '../types';
import { generateTaskContent } from '../services/geminiService';

interface TrackProps {
  track: LearningTrack;
  onStartTask: (task: LearningTask) => void;
  onBack: () => void;
}

const TrackDetailView: React.FC<TrackProps> = ({ track, onStartTask, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('Initializing AI...');

  const loadingMessages = [
    "Consulting Neural Networks...",
    "Synthesizing personalized curriculum...",
    "Generating immersive AI video content...",
    "Rendering visual learning aids...",
    "Deploying code evaluation matrix...",
    "Optimizing data streams for your mastery...",
    "Finalizing visual assets..."
  ];

  useEffect(() => {
    let interval: any;
    if (loading) {
      let idx = 0;
      interval = setInterval(() => {
        idx = (idx + 1) % loadingMessages.length;
        setLoadingMsg(loadingMessages[idx]);
      }, 7000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleStartActive = async () => {
    setLoading(true);
    setLoadingMsg(loadingMessages[0]);
    try {
      const activeNode = track.nodes.find(n => n.status === 'active');
      const task = await generateTaskContent(track.technology, activeNode?.title || track.technology);
      onStartTask(task);
    } catch (e) {
      console.error("Task generation error:", e);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-white/10 p-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-white/5">
            <span className="material-symbols-outlined text-primary">arrow_back_ios_new</span>
          </button>
          <div className="flex-1">
            <h2 className="text-white text-lg font-bold tracking-tight">Path: {track.name}</h2>
            <p className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">Tech: {track.technology}</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-8">
        <div className="p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex justify-between items-end mb-3">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Overall Mastery</p>
              <p className="text-white text-2xl font-bold">{track.name}</p>
            </div>
            <p className="text-primary text-xl font-bold">{track.progress}%</p>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${track.progress}%` }}></div>
          </div>
        </div>

        <div className="relative flex flex-col items-center">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-slate-800"></div>
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-[65%] w-[2px] bg-primary"></div>

          {track.nodes.map((node, i) => (
            <div key={node.id} className="relative w-full grid grid-cols-[1fr_40px_1fr] items-center mb-10">
              <div className="text-right pr-4">
                {i % 2 === 0 && (
                   <>
                    <h4 className="text-white font-bold text-sm">{node.title}</h4>
                    <p className="text-slate-500 text-xs">{node.description}</p>
                   </>
                )}
                {i % 2 !== 0 && node.day && (
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-tighter">Day {node.day}</p>
                )}
              </div>
              <div className="relative z-10 flex justify-center">
                <div className={`size-8 rounded-full flex items-center justify-center text-background-dark shadow-lg ${
                  node.status === 'completed' ? 'bg-primary' : node.status === 'active' ? 'bg-secondary ring-4 ring-secondary/20' : 'bg-slate-800 border-2 border-white/20'
                }`}>
                  <span className="material-symbols-outlined text-[20px] font-bold">
                    {node.status === 'completed' ? 'check' : node.status === 'active' ? 'play_arrow' : 'lock'}
                  </span>
                </div>
              </div>
              <div className="pl-4">
                {i % 2 !== 0 && (
                   <>
                    <h4 className="text-white font-bold text-sm">{node.title}</h4>
                    <p className="text-slate-500 text-xs">{node.description}</p>
                   </>
                )}
                {i % 2 === 0 && node.day && (
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-tighter">Day {node.day}</p>
                )}
              </div>

              {node.isPivot && (
                <div className="col-span-3 mt-4 flex justify-center">
                   <div className="z-10 bg-pivot/20 border border-pivot/50 rounded-xl px-4 py-3 flex flex-col items-center gap-2 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-pivot">
                      <span className="material-symbols-outlined text-lg">psychology</span>
                      <span className="text-[10px] font-black uppercase tracking-widest">AI Adaptation Point</span>
                    </div>
                    <p className="text-white text-sm font-bold text-center">Adaptive Branch Unlocked</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50">
        <button 
          onClick={handleStartActive}
          disabled={loading}
          className="bg-primary hover:scale-105 active:scale-95 transition-all text-background-dark font-bold px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 disabled:opacity-50 min-w-[240px]"
        >
          {loading ? (
             <span className="animate-spin material-symbols-outlined">refresh</span>
          ) : (
            <span className="material-symbols-outlined font-bold">bolt</span>
          )}
          <span className="whitespace-nowrap">{loading ? loadingMsg : 'Begin Daily Mission'}</span>
        </button>
      </div>
    </div>
  );
};

export default TrackDetailView;
