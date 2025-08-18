// Types for the AI Daily Digest system

export interface DigestContent {
  id: string;
  timestamp: Date;
  title: string;
  summary: string;
  techNews: NewsItem[];
  insights: Insight[];
  learningRecommendations: LearningItem[];
  metadata: DigestMetadata;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: Date;
  category: string[];
  relevanceScore: number;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
  category: string;
  trend: 'rising' | 'stable' | 'declining';
}

export interface LearningItem {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'course' | 'tutorial';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  url?: string;
  priority: number;
}

export interface DigestMetadata {
  generationTime: number; // milliseconds
  sources: string[];
  agentStats: AgentStats;
  version: string;
}

export interface AgentStats {
  researcher: {
    sourcesScraped: number;
    articlesFound: number;
    processingTime: number;
  };
  analyst: {
    trendsAnalyzed: number;
    insightsGenerated: number;
    processingTime: number;
  };
  coach: {
    recommendationsGenerated: number;
    processingTime: number;
  };
  writer: {
    sectionsWritten: number;
    wordCount: number;
    processingTime: number;
  };
}

export interface GenerationStatus {
  isRunning: boolean;
  currentAgent: string | null;
  progress: number; // 0-100
  currentTask: string | null;
  startTime?: Date;
  estimatedCompletion?: Date;
  errors: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
}
