
export enum AssessmentStage {
  START = 'START',
  PILOT = 'PILOT',
  AUTOMATION_READY = 'AUTOMATION_READY'
}

export interface DimensionScores {
  daten: number; // 0-4
  strategie: number; // 0-4
  adoption: number; // 0-4
  performance: number; // 0-4
  governance: number; // 0-4
  individuum_kollektiv: number; // 0-4
}

export interface Opportunity {
  title: string;
  description: string;
  reasoning: string;
  field: 'Strategische Ausrichtung & Gesamtführung' | 'Sentiment & Kultur/HR' | 'Produktivität & administrative Prozesse' | 'Beschaffung & Partnernetzwerk' | 'Kundenmarkt & Vertrieb';
}

export interface NextStep {
  step: string;
  goal: string;
  effort: 'S' | 'M' | 'L';
  requirement: string;
}

export interface GovernanceFlag {
  topic: string;
  measure: string;
}

export interface AssessmentResult {
  stage: AssessmentStage;
  total_score: number; // 0-36
  dimension_scores: DimensionScores;
  top_opportunities: Opportunity[];
  next_steps: NextStep[];
  governance_flags: GovernanceFlag[];
  assumptions_or_gaps: string;
  cta_primary: string;
  cta_secondary: string;
}

export interface QuizAnswer {
  id: string;
  code: 'A' | 'B' | 'C' | 'D';
}

export interface UserInput {
  industry: string;
  role: string;
  team_size: string;
  primary_goal: string;
  answers: QuizAnswer[];
}
