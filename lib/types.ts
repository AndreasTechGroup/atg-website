export interface Service {
  slug: string;
  name: string;
  oneLiner: string;
  problem: string;
  solution: string;
  outcome: string;
  priceNote: string;
  flagship?: boolean;
}

export interface Industry {
  slug: string;
  name: string;
  oneLiner: string;
  description: string;
  patterns: string[];
}

export interface ProblemItem {
  label: string;
  description: string;
}

export interface AoifStep {
  label: string;
  description: string;
}

export interface CredibilityItem {
  label: string;
  description: string;
}

export interface FeaturedSolution {
  scenario: string;
  problem: string;
  approach: string;
  isIllustrative: true;
  detailSlug?: string;
  /** Exactly one example should be featured. It renders full-width with a
   *  supporting artifact so the section has a clear entry point instead of
   *  three cards of equal weight. */
  featured?: boolean;
}

export interface SolutionExample {
  slug: string;
  title: string;
  serviceSlug: string;
  eyebrow: string;
  summary: string;
  problem: string;
  currentState: string[];
  futureState: string[];
  outcomes: string[];
  isIllustrative: true;
}

export interface Value {
  name: string;
  description: string;
}

export interface CaseStudy {
  clientOverview: string;
  challenge: string;
  impact: string;
  solution: string;
  results: string;
  quote?: { text: string; attribution: string };
}
