import { CaseStudy, SkillCategory, Value, SuggestedPrompt } from '@/types';

export const personalInfo = {
  name: 'Tanya Gupta',
  title: 'Product Manager',
  tagline: 'Building products that matter',
  bio: `I'm a product manager passionate about creating user-centered digital experiences.
With experience spanning healthcare, fintech, and consumer tech, I bring a data-informed
approach to solving complex problems.`,
  voiceIntro: `Hi, I'm Tanya, a Product Manager who loves building products that make a real difference.
Feel free to ask me about my work, skills, or product philosophy.`,
  email: 'tanya@example.com',
  linkedin: 'linkedin.com/in/tanyagupta',
  twitter: '@tanyagupta',
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'healthcare-platform',
    title: 'Healthcare Patient Portal',
    subtitle: 'Reimagining the patient experience',
    category: 'Healthcare',
    tags: ['Healthcare', 'B2C', 'Mobile'],
    thumbnail: '/images/healthcare.jpg',
    challenge: `Patients struggled to access their health records, schedule appointments,
and communicate with providers through a fragmented system of phone calls and in-person visits.`,
    approach: `Led discovery research with 50+ patients, mapped the end-to-end journey,
identified key pain points, and prioritized features based on impact and feasibility.
Worked closely with engineering to deliver an MVP in 12 weeks.`,
    impact: [
      'Reduced appointment no-shows by 35%',
      'Increased patient satisfaction scores by 42%',
      'Enabled 10,000+ monthly digital check-ins',
    ],
    metrics: [
      { label: 'No-show Reduction', value: '35%' },
      { label: 'Satisfaction Increase', value: '42%' },
      { label: 'Monthly Check-ins', value: '10K+' },
    ],
    voiceSummary: `The Healthcare Patient Portal was about reimagining how patients interact with their healthcare providers.
We reduced no-shows by 35% and increased satisfaction by 42%.`,
  },
  {
    id: 'fintech-dashboard',
    title: 'Financial Analytics Dashboard',
    subtitle: 'Data-driven insights for SMBs',
    category: 'Fintech',
    tags: ['Fintech', 'B2B', 'Analytics'],
    thumbnail: '/images/fintech.jpg',
    challenge: `Small business owners lacked visibility into their financial health,
often making decisions based on gut feeling rather than data.`,
    approach: `Conducted competitive analysis, defined key metrics that matter to SMBs,
designed an intuitive dashboard with progressive disclosure, and implemented real-time alerts.`,
    impact: [
      'Helped businesses save avg. $12K annually',
      'Achieved 78% weekly active user retention',
      'Reduced time-to-insight from days to minutes',
    ],
    metrics: [
      { label: 'Avg. Annual Savings', value: '$12K' },
      { label: 'Weekly Retention', value: '78%' },
      { label: 'Time to Insight', value: 'Minutes' },
    ],
    voiceSummary: `The Financial Analytics Dashboard helped small businesses make data-driven decisions.
Users saved an average of 12 thousand dollars annually with 78% weekly retention.`,
  },
  {
    id: 'consumer-app',
    title: 'Wellness Habit Tracker',
    subtitle: 'Building healthy habits that stick',
    category: 'Consumer',
    tags: ['Consumer', 'Mobile', 'Health & Wellness'],
    thumbnail: '/images/wellness.jpg',
    challenge: `Most habit-tracking apps have high initial engagement but see significant
drop-off after the first week. Users struggle to maintain motivation.`,
    approach: `Applied behavioral science principles, implemented social accountability features,
designed adaptive reminders, and created a reward system that evolves with user progress.`,
    impact: [
      '3x improvement in 30-day retention',
      '500K+ downloads in first 6 months',
      '4.8 star rating on App Store',
    ],
    metrics: [
      { label: '30-day Retention', value: '3x' },
      { label: 'Downloads', value: '500K+' },
      { label: 'App Store Rating', value: '4.8' },
    ],
    voiceSummary: `The Wellness Habit Tracker applies behavioral science to help users build lasting habits.
We achieved 3x improvement in retention and over 500 thousand downloads.`,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'product',
    name: 'Product Strategy',
    icon: '🎯',
    skills: [
      'Product Roadmapping',
      'User Research',
      'A/B Testing',
      'Feature Prioritization',
      'Go-to-Market Strategy',
    ],
  },
  {
    id: 'analytics',
    name: 'Analytics & Data',
    icon: '📊',
    skills: [
      'SQL',
      'Amplitude',
      'Mixpanel',
      'Tableau',
      'Quantitative Analysis',
    ],
  },
  {
    id: 'tools',
    name: 'Tools & Collaboration',
    icon: '🛠️',
    skills: [
      'Figma',
      'Jira',
      'Notion',
      'Linear',
      'Miro',
    ],
  },
  {
    id: 'soft',
    name: 'Leadership',
    icon: '🤝',
    skills: [
      'Cross-functional Leadership',
      'Stakeholder Management',
      'Agile/Scrum',
      'Technical Communication',
      'Mentorship',
    ],
  },
];

export const values: Value[] = [
  {
    id: 'user-centric',
    title: 'User-Centric',
    description: 'Every decision starts with understanding the user. I prioritize research and empathy over assumptions.',
    icon: '👤',
  },
  {
    id: 'data-informed',
    title: 'Data-Informed',
    description: 'Data guides decisions, but doesn\'t make them. I combine quantitative insights with qualitative understanding.',
    icon: '📈',
  },
  {
    id: 'collaborative',
    title: 'Collaborative',
    description: 'Great products come from great teams. I believe in transparency, shared ownership, and collective problem-solving.',
    icon: '🤝',
  },
  {
    id: 'impact-driven',
    title: 'Impact-Driven',
    description: 'I focus on outcomes over outputs. The goal isn\'t to ship features—it\'s to create meaningful change.',
    icon: '🚀',
  },
];

export const suggestedPrompts: SuggestedPrompt[] = [
  { text: 'Tell me about yourself', intent: 'overview' },
  { text: 'Show me your work', intent: 'case_studies' },
  { text: 'What are your skills?', intent: 'skills' },
  { text: 'What\'s your product philosophy?', intent: 'values' },
  { text: 'Healthcare projects', intent: 'case_studies' },
  { text: 'Fintech experience', intent: 'case_studies' },
];

export const voiceResponses = {
  overview: personalInfo.voiceIntro,
  case_studies: `I've worked on several impactful projects across healthcare, fintech, and consumer tech.
Let me show you my featured work.`,
  skills: `My expertise spans product strategy, data analytics, and cross-functional leadership.
I'm proficient in tools like Figma, SQL, and Amplitude.`,
  values: `I believe in user-centric design, data-informed decisions, collaboration, and focusing on impact over outputs.`,
  fallback: `I'm not sure I understood that. You can ask me about my work, skills, or product philosophy.
Or try one of the suggested prompts.`,
  welcome: `Welcome! I'm Tanya's portfolio. You can type or say something like "Show me your work" to explore.`,
};
