import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { analyzeMessage, MAX_LENGTH, validateMessage, type AnalysisResult } from './api';
import './style.css';

type IconName = 'shield' | 'scan' | 'file' | 'spark' | 'lock' | 'arrow' | 'reset' | 'check' | 'alert' | 'bulb' | 'layers';
const paths: Record<IconName, React.ReactNode> = {
  shield: <><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/></>,
  scan: <><path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M3 12h18"/></>,
  file: <><path d="M6 3h8l5 5v13H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v6h5M8 13h7m-7 4h7"/></>,
  spark: <><path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  reset: <><path d="M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  alert: <><path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5m0 3v.1"/></>,
  bulb: <><path d="M9 18h6m-5 3h4M8 14a7 7 0 1 1 8 0c-1 .8-1 2-1 2H9s0-1.2-1-2Z"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/></>
};
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function HeroGraphic() {
  return <svg className="hero-graphic" viewBox="0 0 330 210" aria-hidden="true">
    <defs>
      <linearGradient id="shieldFill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#70f0c4"/><stop offset="1" stopColor="#21a99c"/></linearGradient>
      <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7df0cb" stopOpacity=".65"/><stop offset="1" stopColor="#7df0cb" stopOpacity=".08"/></linearGradient>
    </defs>
    <g fill="none" stroke="url(#ring)">
      <ellipse cx="168" cy="105" rx="125" ry="76" transform="rotate(-17 168 105)"/>
      <ellipse cx="168" cy="105" rx="100" ry="64" transform="rotate(-17 168 105)"/>
      <ellipse cx="168" cy="105" rx="76" ry="51" transform="rotate(-17 168 105)"/>
      <path d="M29 105h274M168 12v186" strokeDasharray="3 6"/>
    </g>
    <circle cx="58" cy="128" r="4" fill="#77e8c0"/><circle cx="263" cy="58" r="4" fill="#77e8c0"/>
    <path d="M168 48 208 63v34c0 26-17 44-40 57-23-13-40-31-40-57V63Z" fill="url(#shieldFill)"/>
    <path d="m150 98 13 13 24-28" fill="none" stroke="#103d38" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <g fill="#9cebd0"><path d="m91 44 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><path d="m246 143 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/></g>
  </svg>;
}
const examples = [
  { label: 'Interview invite', text: 'Hello, thank you for applying for the software engineer role. We would like to schedule an interview next week. Please reply with your availability.' },
  { label: 'Fee and pressure', text: 'Congratulations! Pay a registration fee today to confirm your job. Send your bank details immediately to secure your position.' }
];
function RiskResult({ result }: { result: AnalysisResult }) {
  return <article className={'card result ' + result.riskLevel.toLowerCase()} aria-live="polite">
    <div className="card-heading"><span className="section-icon"><Icon name="scan"/></span><div><span className="kicker">Assessment</span><h2>Analysis result</h2></div></div>
    <div className="risk-summary"><div><span className="kicker">Risk level</span><h3>{result.riskLevel}</h3></div><span className="score">{result.score} / 100</span></div>
    <div className="meter" role="meter" aria-label="Risk score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={result.score}><span style={{width: result.score + '%'}}/></div>
    <section className="result-section"><h3><Icon name="alert" size={18}/> Warning signs</h3>
      {result.warnings.length ? <ul>{result.warnings.map(w => <li key={w.id}>{w.reason}</li>)}</ul> : <p>No configured warning signs matched this message.</p>}
    </section>
    <section className="result-section"><h3><Icon name="bulb" size={18}/> What to verify</h3><ul>{result.safetyTips.map(t => <li key={t}>{t}</li>)}</ul></section>
    <p className="fine-print">This result is advisory. A low score does not guarantee an offer is genuine.</p>
  </article>;
}
function Guide() {
  const steps = [
    ['Paste the message', 'Remove names, phone numbers and other personal details.'],
    ['Review the signals', 'See which warning signs match the message.'],
    ['Verify independently', 'Contact the employer through an official channel.']
  ];
  return <aside className="card guide">
    <div className="card-heading"><span className="section-icon mint"><Icon name="layers"/></span><div><span className="kicker">Quick guide</span><h2>How it works</h2></div></div>
    <ol className="steps">{steps.map(([title, detail], index) => <li key={title}><span className="step-number">0{index + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ol>
    <div className="privacy-note"><Icon name="lock" size={19}/><div><strong>Privacy first</strong><p>Messages are analyzed in memory and are not stored by the application.</p></div></div>
  </aside>;
}
function App() {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  function update(value: string) { setMessage(value); setResult(null); setError(''); }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const problem = validateMessage(message);
    if (problem) { setError(problem); return; }
    setLoading(true); setError(''); setResult(null);
    try { setResult(await analyzeMessage(message)); }
    catch (err) { setError(err instanceof Error && err.message !== 'Failed to fetch' ? err.message : 'Cannot reach the analyzer. Check that the API is running.'); }
    finally { setLoading(false); }
  }
  return <>
    <header className="topbar"><div className="topbar-inner">
      <div className="brand"><span className="brand-mark"><Icon name="shield" size={25}/></span><span>JobShield</span></div>
      <div className="top-label"><span className="status-dot"/> Job seeker toolkit</div>
    </div></header>
    <main>
      <section className="hero"><div className="hero-copy"><span className="hero-tag"><Icon name="shield" size={15}/> Recruitment safety</span>
        <h1>Analyze a job message</h1><p>Spot potential warning signs and know what to verify before you respond.</p>
      </div><HeroGraphic/></section>
      <div className="workspace"><form className="card analyzer" onSubmit={submit}>
        <div className="card-heading"><span className="section-icon"><Icon name="file"/></span><div><span className="kicker">Workspace</span><h2>Message analyzer</h2></div></div>
        <div className="divider"/>
        <label htmlFor="message">Recruitment message</label>
        <textarea id="message" value={message} maxLength={MAX_LENGTH} disabled={loading}
          onChange={e => update(e.target.value)} placeholder="Paste the recruitment message here…" aria-describedby="privacy count"/>
        <div className="input-meta"><span id="privacy"><Icon name="lock" size={14}/> Remove personal details first</span><span id="count">{message.length.toLocaleString()} / 5,000</span></div>
        <div className="examples"><span className="example-label"><Icon name="spark" size={16}/> Try an example</span>
          <div className="chips">{examples.map(ex => <button className="chip" type="button" key={ex.label} disabled={loading} onClick={() => update(ex.text)}>{ex.label}</button>)}</div>
        </div>
        <div className="actions"><button className="primary" disabled={loading} type="submit"><Icon name="scan" size={19}/>{loading ? 'Analyzing…' : 'Analyze message'}<Icon name="arrow" size={18}/></button>
          <button className="secondary" type="button" disabled={loading} onClick={() => update('')}><Icon name="reset" size={17}/> Clear</button></div>
        {error && <p className="error" role="alert"><Icon name="alert" size={18}/> {error}</p>}
      </form>
      {result ? <RiskResult result={result}/> : <Guide/>}
      </div>
    </main>
    <footer><span>JobShield</span><span>Advisory recruitment safety tool</span></footer>
  </>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
