export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export interface Warning { id: string; reason: string }
export interface AnalysisResult {
  riskLevel: RiskLevel;
  score: number;
  warnings: Warning[];
  safetyTips: string[];
}
export const MAX_LENGTH = 5000;
export function validateMessage(text: string): string | null {
  if (!text.trim()) return 'Enter a recruitment message first.';
  if (text.length > MAX_LENGTH) return 'Message must be 5,000 characters or fewer.';
  return null;
}
export async function analyzeMessage(text: string): Promise<AnalysisResult> {
  const response = await fetch('/api/analyze', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text })
  });
  if (!response.ok) {
    if (response.status === 400) throw new Error('Please check your message and try again.');
    throw new Error('Analysis is unavailable. Please try again shortly.');
  }
  return response.json() as Promise<AnalysisResult>;
}
