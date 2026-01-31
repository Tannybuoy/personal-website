// Voice and Intent Types
export type Intent =
  | 'overview'
  | 'case_studies'
  | 'case_detail'
  | 'skills'
  | 'values'
  | 'navigation'
  | 'fallback';

export type VoiceStatus = 'idle' | 'listening' | 'processing' | 'speaking';

export interface VoiceState {
  status: VoiceStatus;
  isVoiceEnabled: boolean;
  isMuted: boolean;
  transcript: string;
  lastIntent: Intent | null;
  error: string | null;
}

// Content Types
export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  thumbnail: string;
  challenge: string;
  approach: string;
  impact: string[];
  metrics: { label: string; value: string }[];
  voiceSummary: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'product' | 'analytics' | 'tools' | 'soft';
  description: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  skills: string[];
}

export interface Value {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SuggestedPrompt {
  text: string;
  intent: Intent;
}

// Navigation Types
export type Section = 'hero' | 'work' | 'skills' | 'values' | 'contact';

export interface NavigationCommand {
  action: 'scroll' | 'back' | 'stop' | 'next' | 'previous';
  target?: Section | string;
}
