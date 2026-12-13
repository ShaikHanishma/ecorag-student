export interface NavItem {
  id: string;
  label: string;
  icon?: string;
  badge?: string;
  description?: string;
}

export interface EcoMetric {
  id: string;
  title: string;
  icon: string;
  value: string | number;
  unit?: string;
  change: string;
  changeType: 'positive' | 'neutral';
  description: string;
  progress: number;
  highlight: string;
}

export interface SearchTopic {
  id: string;
  title: string;
  category: 'offline' | 'online' | 'eco';
  offlineReady: boolean;
  carbonSavings: string;
}

export interface EcosystemStage {
  stage: number;
  title: string;
  description: string;
  requiredScore: number;
  unlocked: boolean;
  floraCount: number;
  icon: string;
}
