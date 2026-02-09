
export interface AnalysisResult {
  doctorSummary: string;
  patientExplanation: string;
  trend: 'improving' | 'worsening' | 'stable' | 'initial';
  keyObservations: string[];
}

export interface TimelineEntry {
  id: string;
  timestamp: number;
  imageUrl: string;
  notes: string;
  painLevel: number;
  analysis?: AnalysisResult;
}

export interface CareHistory {
  entries: TimelineEntry[];
}
