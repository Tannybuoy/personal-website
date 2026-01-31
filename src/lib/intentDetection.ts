import { Intent, NavigationCommand } from '@/types';
import { caseStudies } from '@/data/content';

interface IntentResult {
  intent: Intent;
  confidence: number;
  params?: {
    caseId?: string;
    category?: string;
    navigation?: NavigationCommand;
  };
}

// Keyword mappings for each intent
const intentKeywords: Record<Intent, string[]> = {
  overview: [
    'about', 'yourself', 'who are you', 'introduce', 'tell me about',
    'background', 'summary', 'intro', 'hello', 'hi', 'hey',
  ],
  case_studies: [
    'work', 'projects', 'portfolio', 'case study', 'case studies',
    'show me', 'examples', 'experience', 'what have you',
    'healthcare', 'fintech', 'consumer', 'health', 'finance',
    'mobile', 'b2b', 'b2c', 'analytics',
  ],
  case_detail: [
    'tell me more', 'more about', 'detail', 'details', 'expand',
    'what was', 'how did', 'challenge', 'approach', 'impact',
    'results', 'metrics', 'outcome', 'this project', 'this one',
  ],
  skills: [
    'skills', 'tools', 'expertise', 'technologies', 'tech stack',
    'what can you do', 'capabilities', 'strengths', 'proficient',
    'experience with', 'know how to',
  ],
  values: [
    'values', 'philosophy', 'principles', 'approach', 'believe',
    'methodology', 'how do you work', 'work style', 'mindset',
    'what matters', 'important to you',
  ],
  navigation: [
    'stop', 'go back', 'back', 'next', 'previous', 'scroll',
    'top', 'bottom', 'home', 'contact', 'skip', 'pause', 'quiet',
    'mute', 'unmute', 'shut up',
  ],
  fallback: [],
};

// Category keywords for filtering case studies
const categoryKeywords: Record<string, string[]> = {
  Healthcare: ['healthcare', 'health', 'medical', 'patient', 'hospital'],
  Fintech: ['fintech', 'finance', 'financial', 'money', 'banking', 'payment'],
  Consumer: ['consumer', 'wellness', 'habit', 'mobile app', 'lifestyle'],
};

// Case study specific keywords
const caseKeywords: Record<string, string[]> = {
  'healthcare-platform': ['patient portal', 'healthcare platform', 'appointment'],
  'fintech-dashboard': ['dashboard', 'analytics dashboard', 'financial analytics', 'smb'],
  'consumer-app': ['habit tracker', 'wellness', 'habit', 'tracking app'],
};

// Navigation command patterns
const navigationPatterns: { pattern: RegExp; command: NavigationCommand }[] = [
  { pattern: /\b(stop|pause|quiet|shut up|mute)\b/i, command: { action: 'stop' } },
  { pattern: /\b(go back|back|previous)\b/i, command: { action: 'back' } },
  { pattern: /\b(next|continue|forward)\b/i, command: { action: 'next' } },
  { pattern: /\bscroll (to )?(top|home)\b/i, command: { action: 'scroll', target: 'hero' } },
  { pattern: /\bscroll (to )?(work|projects|portfolio)\b/i, command: { action: 'scroll', target: 'work' } },
  { pattern: /\bscroll (to )?(skills)\b/i, command: { action: 'scroll', target: 'skills' } },
  { pattern: /\bscroll (to )?(contact|bottom)\b/i, command: { action: 'scroll', target: 'contact' } },
];

function normalizeText(text: string): string {
  return text.toLowerCase().trim();
}

function calculateKeywordScore(text: string, keywords: string[]): number {
  const normalized = normalizeText(text);
  let score = 0;

  for (const keyword of keywords) {
    if (normalized.includes(keyword.toLowerCase())) {
      // Longer keyword matches are worth more
      score += keyword.length / 5;
    }
  }

  return score;
}

function detectCategory(text: string): string | null {
  const normalized = normalizeText(text);

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (normalized.includes(keyword)) {
        return category;
      }
    }
  }

  return null;
}

function detectCaseStudy(text: string): string | null {
  const normalized = normalizeText(text);

  // Check for specific case study mentions
  for (const [caseId, keywords] of Object.entries(caseKeywords)) {
    for (const keyword of keywords) {
      if (normalized.includes(keyword)) {
        return caseId;
      }
    }
  }

  // Check for case study titles
  for (const caseStudy of caseStudies) {
    if (normalized.includes(caseStudy.title.toLowerCase())) {
      return caseStudy.id;
    }
  }

  return null;
}

function detectNavigationCommand(text: string): NavigationCommand | null {
  for (const { pattern, command } of navigationPatterns) {
    if (pattern.test(text)) {
      return command;
    }
  }
  return null;
}

export function detectIntent(text: string): IntentResult {
  if (!text || text.trim().length === 0) {
    return { intent: 'fallback', confidence: 0 };
  }

  const normalized = normalizeText(text);

  // Check for navigation commands first (highest priority)
  const navCommand = detectNavigationCommand(normalized);
  if (navCommand) {
    return {
      intent: 'navigation',
      confidence: 0.9,
      params: { navigation: navCommand },
    };
  }

  // Calculate scores for each intent
  const scores: { intent: Intent; score: number }[] = [];

  for (const [intent, keywords] of Object.entries(intentKeywords)) {
    if (intent === 'fallback' || intent === 'navigation') continue;
    const score = calculateKeywordScore(normalized, keywords);
    scores.push({ intent: intent as Intent, score });
  }

  // Sort by score descending
  scores.sort((a, b) => b.score - a.score);

  const topScore = scores[0];

  // If no meaningful match, return fallback
  if (topScore.score < 0.5) {
    return { intent: 'fallback', confidence: 0.3 };
  }

  // Build result with additional params
  const result: IntentResult = {
    intent: topScore.intent,
    confidence: Math.min(topScore.score / 3, 1),
    params: {},
  };

  // Add category filter for case_studies intent
  if (topScore.intent === 'case_studies') {
    const category = detectCategory(normalized);
    if (category) {
      result.params!.category = category;
    }
  }

  // Detect specific case study for case_detail
  if (topScore.intent === 'case_detail' || topScore.intent === 'case_studies') {
    const caseId = detectCaseStudy(normalized);
    if (caseId) {
      result.intent = 'case_detail';
      result.params!.caseId = caseId;
    }
  }

  return result;
}

// Export for testing
export { normalizeText, calculateKeywordScore, detectCategory, detectCaseStudy };
