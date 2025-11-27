export interface MemoSection {
  title: string;
  content: string;
}

export interface LegalMemo {
  summary: string;
  jurisdiction: string;
  sections: MemoSection[];
  conclusion: string;
}

export enum SectionId {
  HERO = 'hero',
  FEATURES = 'features',
  DEMO = 'demo',
  COMPARISON = 'comparison',
  TESTIMONIALS = 'testimonials',
  CONTACT = 'contact',
}

export type PolicyKey = 'privacy' | 'terms' | 'security' | 'cookies' | 'refund';