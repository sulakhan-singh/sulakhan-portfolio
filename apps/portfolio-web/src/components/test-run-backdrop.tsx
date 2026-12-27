'use client';
import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const checks = [
  'Browser launch', 'Login flow', 'API response', 'Checkout flow', 'Data validation', 'Report generation',
];

export function TestRunBackdrop() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(7);
  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => setTick(n => (n + 1) % 20), 750);
    return () => clearInterval(timer);
  }, [reduce]);
  const complete = Math.min(6, Math.floor(tick / 3));
  const percent = Math.round(tick / 19 * 100);
  const first = Math.max(0, Math.min(3, complete - 1));
  return <div className="test-backdrop" aria-hidden="true">
    <div className="test-window">
      <div className="test-window-bar"><span className="window-dots"><i/><i/><i/></span><span>DEMO RUN</span></div>
      <div className="test-window-content">
        <div className="test-window-title"><span>Browser suite</span><i className="run-indicator"/></div>
        <div className="test-rows">{checks.slice(first, first + 3).map((name, i) => {
          const index = first + i;
          const state = index < complete ? 'passed' : index === complete ? 'running' : 'queued';
          return <div className={'test-row ' + state} key={name}><span className="test-state">{state === 'passed' ? '✓' : state === 'running' ? '◌' : '·'}</span><span>{name}</span></div>;
        })}</div>
        <div className="test-progress"><i style={{width: percent + '%'}}/></div>
      </div>
    </div>
    <div className="pipeline-window">
      <div className="pipeline-label">EXECUTION</div>
      <div className="pipeline-meter">
        <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" className="meter-track"/><circle cx="30" cy="30" r="24" className="meter-value" strokeDasharray="151" strokeDashoffset={151 * (1 - percent / 100)}/></svg>
        <span>{percent}%</span>
      </div>
      <div className="pipeline-status"><i className="run-indicator"/>{complete === 6 ? 'Complete' : 'Running'}</div>
    </div>
  </div>;
}
