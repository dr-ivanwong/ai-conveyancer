export enum RiskLevel {
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low',
  INFO = 'Info'
}

export interface AnalysisResult {
  section: string;
  riskLevel: RiskLevel;
  concern: string;
  recommendation: string;
  referenceToAct?: string;
}

export interface AnalysisResponse {
  summary: string;
  items: AnalysisResult[];
}
