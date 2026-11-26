"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Petal = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotate: number;
  tone: boolean;
};

export default function Petals({ count = 16 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  // Random values are created after mount so server and browser HTML match.
  useEffect(() => {
    setPetals(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        duration: 9 + Math.random() * 9,
        delay: -Math.random() * 16,
        drift: -70 + Math.random() * 140,
        rotate: Math.random() * 360,
        tone: Math.random() > 0.5,
      }))
    );
  }, [count]);

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => {
        const style = {
          left: `${p.left}%`,
          width: p.size,
          height: p.size * 1.3,
          animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`,
          background: p.tone
            ? "linear-gradient(135deg,#ffd1dc,#f58aa8)"
            : "linear-gradient(135deg,#ffe3ea,#e8638f)",
          "--drift": `${p.drift}px`,
          "--rot": `${p.rotate}deg`,
        } as CSSProperties;
        return <span key={p.id} className="petal" style={style} />;
      })}
    </div>
  );
}