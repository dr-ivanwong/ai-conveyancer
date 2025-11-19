import { AnalysisResponse } from '../types';

const ANALYZE_ENDPOINT = '/api/analyze';

interface AnalyzeRequestPayload {
  data: string;
  mimeType: string;
}

interface AnalyzeError {
  error?: string;
}

export const analyzeContract = async (base64Data: string, mimeType: string): Promise<AnalysisResponse> => {
  const payload: AnalyzeRequestPayload = {
    data: base64Data,
    mimeType,
  };

  const response = await fetch(ANALYZE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    const message = (data as AnalyzeError).error || 'Failed to analyze document.';
    throw new Error(message);
  }

  return data as AnalysisResponse;
};
