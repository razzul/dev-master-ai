
import React, { useRef, useState, useEffect } from 'react';
import { LearningTask } from '../types';

interface TaskProps {
  task: LearningTask;
  onStartEval: () => void;
  onBack: () => void;
}

const TaskView: React.FC<TaskProps> = ({ task, onStartEval, onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [duration, setDuration] = useState(0);
  const [isMetadataLoaded, setIsMetadataLoaded] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
      setIsMetadataLoaded(true);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * videoRef.current.duration;
    }
  };

  const changeSpeed = (speed: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
      setPlaybackSpeed(speed);
      setShowSettings(false);
    }
  };

  const togglePiP = async () => {
    try {
      if (videoRef.current && document.pictureInPictureEnabled) {
        // Ready state 1 (HAVE_METADATA) or higher is required for PiP
        if (videoRef.current.readyState < 1) {
          return;
        }
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await videoRef.current.requestPictureInPicture();
        }
      }
    } catch (error) {
      console.error("PiP failed", error);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col min-h-screen pb-32">
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-white/5 p-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-white/5">
            <span className="material-symbols-outlined text-primary">arrow_back_ios_new</span>
          </button>
          <div>
            <h2 className="text-white text-sm font-bold uppercase tracking-tight">Daily Mission</h2>
            <p className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">Active Neural Link</p>
          </div>
        </div>
      </header>

      {/* Enhanced Video Player Section */}
      <section className="relative aspect-video overflow-hidden bg-black group shadow-2xl">
        <video 
          ref={videoRef}
          src={task.videoUrl} 
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          playsInline
          className="w-full h-full object-contain cursor-pointer"
        />

        {/* Custom Overlay Controls */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 transition-opacity duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
          
          {/* Play/Pause Large Center Button */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center">
              <button 
                onClick={togglePlay}
                className="size-20 rounded-full bg-primary/20 backdrop-blur-md text-white border border-primary/40 flex items-center justify-center transition-transform active:scale-90"
              >
                <span className="material-symbols-outlined !text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
              </button>
            </div>
          )}

          {/* Bottom Control Bar */}
          <div className="absolute inset-x-0 bottom-0 p-4 space-y-3">
            {/* Progress Bar */}
            <div 
              className="h-1.5 w-full bg-white/10 rounded-full cursor-pointer overflow-hidden relative"
              onClick={handleProgressClick}
            >
              <div 
                className="h-full bg-primary shadow-[0_0_12px_rgba(0,171,184,1)] absolute left-0 top-0 transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button onClick={togglePlay} className="text-white">
                  <span className="material-symbols-outlined text-2xl">
                    {isPlaying ? 'pause' : 'play_arrow'}
                  </span>
                </button>
                <div className="text-[10px] font-mono text-slate-300 flex gap-1">
                  <span className="text-white font-bold">{formatTime(videoRef.current?.currentTime || 0)}</span>
                  <span className="opacity-40">/</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={togglePiP}
                  disabled={!isMetadataLoaded}
                  className={`text-white/60 hover:text-white transition-colors ${!isMetadataLoaded ? 'opacity-20 cursor-not-allowed' : ''}`}
                  title="Picture-in-Picture"
                >
                  <span className="material-symbols-outlined text-xl">picture_in_picture_alt</span>
                </button>
                
                <div className="relative">
                  <button 
                    onClick={() => setShowSettings(!showSettings)}
                    className={`flex items-center gap-1 px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-bold transition-colors ${showSettings ? 'text-primary border-primary/40' : 'text-slate-400'}`}
                  >
                    {playbackSpeed}x
                    <span className="material-symbols-outlined text-sm">settings</span>
                  </button>

                  {showSettings && (
                    <div className="absolute bottom-full right-0 mb-2 w-32 glass-panel rounded-xl overflow-hidden shadow-2xl border border-primary/20 p-1 z-50">
                      <div className="p-2 border-b border-white/5 text-[9px] font-black text-slate-500 uppercase tracking-widest">Playback Speed</div>
                      {[0.5, 1, 1.5, 2].map(speed => (
                        <button 
                          key={speed}
                          onClick={() => changeSpeed(speed)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition-colors ${playbackSpeed === speed ? 'bg-primary text-white' : 'text-slate-300 hover:bg-white/5'}`}
                        >
                          {speed}x {speed === 1 && '(Normal)'}
                        </button>
                      ))}
                      <div className="p-2 border-t border-white/5 text-[9px] font-black text-slate-500 uppercase tracking-widest">Quality</div>
                      <button className="w-full text-left px-3 py-2 text-xs font-bold text-slate-500 cursor-default">
                        Auto (720p)
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visualizer Effect Overlay (Futuristic Decor) */}
        <div className="absolute top-4 right-4 pointer-events-none z-20 flex gap-0.5 items-end h-4">
           {[...Array(5)].map((_, i) => (
             <div 
               key={i} 
               className={`w-0.5 bg-primary/40 rounded-full transition-all duration-300 ${isPlaying ? 'animate-pulse' : 'h-1'}`}
               style={{ height: isPlaying ? `${Math.random() * 100}%` : '4px', transitionDelay: `${i * 50}ms` }}
             ></div>
           ))}
        </div>
      </section>

      <article className="px-5 pt-8 space-y-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
             <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] font-black text-primary uppercase tracking-widest">Daily Task</span>
             <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{task.difficulty}</span>
          </div>
          <h1 className="text-white text-3xl font-bold tracking-tight mb-2 leading-tight">{task.title}</h1>
          <p className="text-slate-400 text-sm leading-relaxed">{task.description}</p>
        </div>

        <div className="bg-card-dark border border-white/5 rounded-2xl p-6 relative overflow-hidden group/card shadow-xl">
          <div className="absolute -top-6 -right-6 p-12 opacity-5 group-hover/card:opacity-10 transition-opacity">
            <span className="material-symbols-outlined !text-9xl text-primary">psychology</span>
          </div>
          <div className="relative z-10">
            <h3 className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary animate-ping"></span>
              Strategic Objective
            </h3>
            <p className="text-slate-100 text-base font-medium leading-relaxed">
              {task.evaluation.question}
            </p>
          </div>
        </div>

        <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
          <div 
            className="prose-code:text-primary prose-code:bg-primary/5 prose-code:px-1 prose-code:rounded"
            dangerouslySetInnerHTML={{ __html: task.content.replace(/\n/g, '<br/>') }} 
          />
        </div>
      </article>

      <footer className="fixed bottom-0 inset-x-0 z-50 p-6 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent pt-12">
        <div className="max-w-md mx-auto">
          <button 
            onClick={onStartEval}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl shadow-[0_0_30px_rgba(0,171,184,0.3)] flex items-center justify-center gap-3 active:scale-[0.98] transition-all group border border-primary/50"
          >
            <span className="text-xs uppercase tracking-[0.2em] font-black">Begin Technical Assessment</span>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">terminal</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default TaskView;
