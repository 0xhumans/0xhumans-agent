export interface TweetMock {
  id: string;
  author: string;
  handle: string;
  content: string;
  metrics: {
    likes: number;
    retweets: number;
    replies: number;
  };
  timestamp: string;
}

export interface AnalysisResult {
  relevanceScore: number;
  reasoning: string;
  suggestedReply: string | null;
  requiresAction: boolean;
}

export enum Tab {
  DASHBOARD = 'DASHBOARD',
  ANALYZER = 'ANALYZER',
  CONFIGURATION = 'CONFIGURATION',
  DEPLOYMENT = 'DEPLOYMENT'
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'action';
  message: string;
}