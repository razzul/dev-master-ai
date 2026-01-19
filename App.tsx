
import React, { useState, useEffect, useCallback } from 'react';
import { 
  AppState, 
  UserProfile, 
  LearningTrack, 
  LearningTask, 
  Difficulty 
} from './types';
import AuthView from './views/AuthView';
import DashboardView from './views/DashboardView';
import TrackDetailView from './views/TrackDetailView';
import TaskView from './views/TaskView';
import EvaluationView from './views/EvaluationView';
import ProfileView from './views/ProfileView';
import CatalogView from './views/CatalogView';
import AchievementView from './views/AchievementView';
import Navigation from './components/Navigation';

const INITIAL_USER: UserProfile = {
  name: "Dev_Alpha",
  rank: "SENIOR ARCHITECT",
  level: 42,
  xp: 1250,
  streak: 14,
  totalXp: 12400,
  globalRank: 1284,
  avatar: "https://picsum.photos/seed/dev/200"
};

const MOCK_TRACKS: LearningTrack[] = [
  {
    id: 't1',
    name: 'GOLANG BACKEND',
    technology: 'Go',
    progress: 65,
    mastered: false,
    etaDays: 12,
    nodes: [
      { id: 'n1', title: 'Basic Syntax', description: 'Types and flow control', status: 'completed', day: 1 },
      { id: 'n2', title: 'Structs & Interfaces', description: 'Composition over inheritance', status: 'completed', day: 2 },
      { id: 'n3', title: 'Concurrency Basics', description: 'Channels and Goroutines', status: 'active', day: 3 },
      { id: 'p1', title: 'Advanced Patterns', description: 'AI Pivot: Worker Pools', status: 'locked', isPivot: true },
      { id: 'n4', title: 'Microservices', description: 'GRPC and Protobuf', status: 'locked' }
    ]
  },
  {
    id: 't2',
    name: 'SWIFTUI DESIGN',
    technology: 'Swift',
    progress: 32,
    mastered: false,
    etaDays: 24,
    nodes: [
      { id: 's1', title: 'Views & Modifiers', description: 'Declarative layout', status: 'completed', day: 1 },
      { id: 's2', title: 'State Management', description: '@State and @Binding', status: 'active', day: 2 },
      { id: 's3', title: 'Animations', description: 'Implicit vs Explicit', status: 'locked' }
    ]
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<AppState>('auth');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [tracks, setTracks] = useState<LearningTrack[]>(MOCK_TRACKS);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [activeTask, setActiveTask] = useState<LearningTask | null>(null);

  // Persistence (Mock)
  useEffect(() => {
    const saved = localStorage.getItem('devmaster_user');
    if (saved) {
      // setUser(JSON.parse(saved));
      // setView('dash');
    }
  }, []);

  const handleLogin = () => setView('dash');
  
  const openTrack = (id: string) => {
    setSelectedTrackId(id);
    setView('track-detail');
  };

  const startTask = (task: LearningTask) => {
    setActiveTask(task);
    setView('task');
  };

  const completeTask = (xp: number) => {
    setUser(prev => ({
      ...prev,
      xp: prev.xp + xp,
      totalXp: prev.totalXp + xp,
      streak: prev.streak + 1
    }));
    setView('achievement');
  };

  const currentTrack = tracks.find(t => t.id === selectedTrackId);

  return (
    <div className="min-h-screen bg-background-dark text-white font-display">
      <main className="max-w-md mx-auto min-h-screen flex flex-col pb-20">
        {view === 'auth' && <AuthView onLogin={handleLogin} />}
        {view === 'dash' && <DashboardView user={user} tracks={tracks} onOpenTrack={openTrack} />}
        {view === 'track-detail' && currentTrack && (
          <TrackDetailView track={currentTrack} onStartTask={startTask} onBack={() => setView('dash')} />
        )}
        {view === 'task' && activeTask && (
          <TaskView task={activeTask} onStartEval={() => setView('eval')} onBack={() => setView('track-detail')} />
        )}
        {view === 'eval' && activeTask && (
          <EvaluationView task={activeTask} onComplete={completeTask} onBack={() => setView('task')} />
        )}
        {view === 'profile' && <ProfileView user={user} onBack={() => setView('dash')} />}
        {view === 'catalog' && <CatalogView onBack={() => setView('dash')} />}
        {view === 'achievement' && <AchievementView onNext={() => setView('dash')} />}
      </main>

      {view !== 'auth' && (
        <Navigation 
          currentView={view} 
          onNavigate={(v) => setView(v)} 
        />
      )}
    </div>
  );
};

export default App;
