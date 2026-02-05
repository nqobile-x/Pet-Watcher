export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        content: string;
      }[];
    }[];
  };
}

export interface GroundingMetadata {
  groundingChunks: GroundingChunk[];
}

export interface AnalysisResult {
  text: string;
  title: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  SYMPTOM_CHECKER = 'SYMPTOM_CHECKER',
  VET_FINDER = 'VET_FINDER',
  CHAT = 'CHAT',
  NEWS = 'NEWS',
}