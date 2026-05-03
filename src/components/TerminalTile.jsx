import { useEffect, useRef, useState } from 'react';

const LINES = [
  { kind: 'cmd', text: '> python forecast.py --model ARIMA' },
  { kind: 'out', text: '  ✓ MAPE: 4.2%  R²: 0.87' },
  { kind: 'cmd', text: '> anomaly_detect.run(threshold=0.95)' },
  { kind: 'out', text: '  ✓ Flagged: 14 accounts  FPR: -35%' },
  { kind: 'cmd', text: '> rag_query("diesel tax east region")' },
  { kind: 'out', text: '  ✓ Retrieved: 3 chunks  Score: 0.96' },
  { kind: 'cmd', text: '> cv_pipeline.infer(frame=current)' },
  { kind: 'out', text: '  ✓ Accuracy: 91.2%  Latency: 18ms' },
  { kind: 'cmd', text: '> dashboard.deploy(users=50)' },
  { kind: 'out', text: '  ✓ Live. Reporting: real-time' },
];

const VISIBLE = 6;

export default function TerminalTile() {
  const [history, setHistory] = useState([]);  // [{kind,text}]
  const [typing, setTyping] = useState({ kind: 'cmd', text: '' });
  const idxRef = useRef(0);
  const charRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      const cur = LINES[idxRef.current];
      if (charRef.current < cur.text.length) {
        charRef.current += 1;
        setTyping({ kind: cur.kind, text: cur.text.slice(0, charRef.current) });
        timerRef.current = setTimeout(tick, 35 + Math.random() * 25);
      } else {
        // line finished — push to history, advance
        setHistory((h) => {
          const next = [...h, cur];
          return next.length > VISIBLE ? next.slice(next.length - VISIBLE) : next;
        });
        charRef.current = 0;
        idxRef.current = (idxRef.current + 1) % LINES.length;
        setTyping({ kind: LINES[idxRef.current].kind, text: '' });
        timerRef.current = setTimeout(tick, cur.kind === 'out' ? 900 : 350);
      }
    };
    timerRef.current = setTimeout(tick, 500);
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div className="terminal-tile">
      <div className="terminal-header">
        <span className="terminal-dot r" />
        <span className="terminal-dot y" />
        <span className="terminal-dot g" />
      </div>
      {history.map((l, i) => (
        <div key={i} className={`terminal-line ${l.kind}`}>{l.text}</div>
      ))}
      <div className={`terminal-line ${typing.kind}`}>
        {typing.text}
        <span className="terminal-cursor" />
      </div>
    </div>
  );
}
