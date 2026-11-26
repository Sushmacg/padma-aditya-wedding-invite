"use client";

import { useEffect, useState } from "react";

// 14 December 2026, 9:05 AM India time
const TARGET = new Date("2026-12-14T09:05:00+05:30").getTime();
const LEFTS = [9.23, 30.26, 51.28, 72.31]; // horizontal position of each box, in percent

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  let s = Math.max(0, Math.floor((TARGET - now) / 1000));
  const days = Math.floor(s / 86400);
  s -= days * 86400;
  const hours = Math.floor(s / 3600);
  s -= hours * 3600;
  const mins = Math.floor(s / 60);
  s -= mins * 60;

  const cells: [string, number][] = [
    ["DAYS", days],
    ["HOURS", hours],
    ["MINS", mins],
    ["SECS", s],
  ];

  return (
    <div className="cd" role="timer" aria-label="Time remaining until the Muhurtham on 14 December 2026 at 9:05 AM">
      {cells.map(([label, value], i) => (
        <div key={label} className="cd-cell" style={{ left: `${LEFTS[i]}%` }}>
          <span className="cd-num">{pad(value)}</span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  );
}