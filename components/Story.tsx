"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FamilyScene from "./FamilyScene";
import CoupleScene from "./CoupleScene";
import EventsScene from "./EventsScene";
import ClosingScene from "./ClosingScene";
import Petals from "./Petals";

const SPEED = 42; // auto-scroll speed in pixels per second (lower = slower)
const START_DELAY_MS = 1500; // wait after the opening has gone before scrolling
const IDLE_RESUME_MS = 5000; // resume this long after the visitor stops touching the page

export default function Story({ active }: { active: boolean }) {
  const [atTop, setAtTop] = useState(true);
  const [auto, setAuto] = useState(true);
  const autoRef = useRef(true);

  useEffect(() => {
    autoRef.current = auto;
  }, [auto]);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Measure again as images load and once the opening has lifted away
    const timers = [600, 1800, 4200].map((ms) => window.setTimeout(() => ScrollTrigger.refresh(), ms));
    const onScroll = () => setAtTop(window.scrollY < 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Slow automatic scrolling
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let pos = window.scrollY;
    let last = performance.now();
    const startAt = last + START_DELAY_MS;
    let lastInput = -Infinity;

    const onInput = () => {
      lastInput = performance.now();
    };
    const events = ["wheel", "touchstart", "touchmove", "touchend", "keydown", "pointerdown"];
    events.forEach((e) => window.addEventListener(e, onInput, { passive: true }));

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const paused = !autoRef.current || t - lastInput < IDLE_RESUME_MS || t < startAt;
      if (paused) {
        pos = window.scrollY; // follow wherever the visitor scrolled to
      } else {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (pos < max) {
          pos = Math.min(max, pos + SPEED * dt);
          window.scrollTo(0, pos);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      events.forEach((e) => window.removeEventListener(e, onInput));
    };
  }, [active]);

  return (
    <main className="story">
      <FamilyScene />
      <CoupleScene />
      <EventsScene />
      <ClosingScene />

      {/* Petals fall over the whole page, so they are never cut at a scene joint */}
      <div className="petals-fixed" aria-hidden="true">
        <Petals count={16} />
      </div>

      <div className={`scroll-cue${atTop && active ? "" : " hide"}`} aria-hidden="true">
        SCROLL DOWN
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b1d3a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>

      {active && (
        <button
          type="button"
          className="auto-fab"
          onClick={() => setAuto((a) => !a)}
          aria-pressed={auto}
          aria-label={auto ? "Pause automatic scrolling" : "Resume automatic scrolling"}
        >
          {auto ? (
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      )}
    </main>
  );
}