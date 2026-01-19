
export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard'
}

export interface LearningTask {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  difficulty: Difficulty;
  content: string; // Markdown or HTML content
  videoUrl?: string;
  codeSnippet?: string;
  evaluation: {
    question: string;
    starterCode: string;
    solutionPattern: string;
  };
}

export interface Node {
  id: string;
  title: string;
  description: string;
  status: 'locked' | 'completed' | 'active';
  day?: number;
  isPivot?: boolean;
}

export interface LearningTrack {
  id: string;
  name: string;
  technology: string;
  progress: number;
  activeTaskId?: string;
  nodes: Node[];
  mastered: boolean;
  etaDays: number;
}

export interface UserProfile {
  name: string;
  rank: string;
  level: number;
  xp: number;
  streak: number;
  totalXp: number;
  globalRank: number;
  avatar: string;
}

export type AppState = 'auth' | 'dash' | 'track-detail' | 'task' | 'eval' | 'profile' | 'catalog' | 'achievement';
