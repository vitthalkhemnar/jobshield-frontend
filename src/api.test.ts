import { describe, expect, it, vi, afterEach } from 'vitest';
import { analyzeMessage, MAX_LENGTH, validateMessage } from './api';

afterEach(() => vi.unstubAllGlobals());
describe('message validation', () => {
  it('rejects blanks and oversized messages', () => {
    expect(validateMessage('  ')).toBeTruthy();
    expect(validateMessage('x'.repeat(MAX_LENGTH + 1))).toBeTruthy();
    expect(validateMessage('Interview invitation')).toBeNull();
  });
  it('posts the message and returns the result', async () => {
    const result = { riskLevel: 'LOW', score: 0, warnings: [], safetyTips: [] };
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => result });
    vi.stubGlobal('fetch', fetchMock);
    expect(await analyzeMessage('Hello')).toEqual(result);
    expect(fetchMock).toHaveBeenCalledWith('/api/analyze', expect.objectContaining({ method: 'POST', body: '{"text":"Hello"}' }));
  });
  it('handles API errors', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 400 }));
    await expect(analyzeMessage('Hello')).rejects.toThrow('check your message');
  });
});
