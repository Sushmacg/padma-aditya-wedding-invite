"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import gsap from "gsap";
import Petals from "./Petals";
import { useMusic } from "./MusicProvider";

type Phase = "loading" | "ready" | "opening";

const SCENE = "/images/site/scene-1-opening.png";

export default function Opening({ onEnter }: { onEnter: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [loaded, setLoaded] = useState(false);
  const { start } = useMusic();

  // Use the real image shape so every overlay stays exactly on the artwork
  const applyShape = useCallback((img: HTMLImageElement) => {
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      root.current?.style.setProperty("--ar", String(img.naturalWidth / img.naturalHeight));
      setLoaded(true);
    }
  }, []);

  const onImageLoad = (e: SyntheticEvent<HTMLImageElement>) => applyShape(e.currentTarget);

  // Image may already be cached before React attaches onLoad
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) applyShape(img);
  }, [applyShape]);

  // 1. Loading curtain lifts, then the scene blooms open from the centre
  useEffect(() => {
    if (!loaded) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(".loader", { yPercent: -100, duration: 1.1, ease: "power4.inOut", delay: 0.5 })
        .fromTo(
          ".scene-box",
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.6 },
          "<0.15"
        )
        
        .set(".loader", { display: "none" })
        .call(() => setPhase("ready"), undefined, "-=1.2");
      if (reduce) tl.progress(1);
    }, root);
    return () => ctx.revert();
  }, [loaded]);

  // 2. Layered pointer parallax (desktop): background and scene move differently
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    if (!el) return;
    const bg = el.querySelector(".par-bg");
    const scene = el.querySelector(".scene-box");
    if (!bg || !scene) return;

    const opts = { duration: 1.4, ease: "power3" };
    const bgX = gsap.quickTo(bg, "x", opts);
    const bgY = gsap.quickTo(bg, "y", opts);
    const scX = gsap.quickTo(scene, "x", opts);
    const scY = gsap.quickTo(scene, "y", opts);

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      bgX(nx * -26);
      bgY(ny * -26);
      scX(nx * 10);
      scY(ny * 8);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // 3. Click the seal: golden burst, scene zooms toward Ganesha and fades, music starts
  const openInvitation = useCallback(() => {
    if (phase !== "ready") return;
    setPhase("opening");
    start();

    const q = gsap.utils.selector(root);
    onEnter();
    const tl = gsap.timeline();
    tl.fromTo(
      q(".seal-burst"),
      { scale: 0.4, opacity: 0.95 },
      { scale: 11, opacity: 0, duration: 1.2, ease: "power2.out" }
    )
      .to(q(".seal-ring"), { opacity: 0, duration: 0.2 }, "<")
      .to(
        q(".scene-box"),
        { y: 0, duration: 0.01 },
        "<0.1"
      )
      
      .to(root.current, { yPercent: -100, duration: 1.5, ease: "power3.inOut" }, "-=0.6");
  }, [phase, onEnter, start]);

  return (
    <div ref={root} className="opening" data-phase={phase}>
      {/* Loading curtain */}
      <div className="loader" aria-hidden="true">
        <span className="loader-mark">P &amp; A</span>
      </div>

      {/* Blurred copy of the same artwork fills the sides on wide screens */}
      <div className="par-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="backdrop-img" src={SCENE} alt="" />
      </div>

      {/* Your exact opening screen, with animation layered on top */}
      <div className="scene-box">
        <div className="scene-zoom">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            className="scene-img"
            src={SCENE}
            onLoad={onImageLoad}
            alt="Wedding invitation: with the blessings of the Almighty, Padma and Aditya invite you to their wedding."
          />

          {/* Ganesha's eyes blink */}
          

          {/* Shimmer across the text panel */}
          <span className="shine" aria-hidden="true" />

          {/* Clickable seal */}
          <div className="seal-spot">
            <span className="seal-ring" aria-hidden="true" />
            <span className="seal-burst" aria-hidden="true" />
            <button
              type="button"
              className="seal-hit"
              onClick={openInvitation}
              disabled={phase !== "ready"}
              aria-label="Open invitation"
            />
          </div>
        </div>
      </div>

      {/* Foreground petals */}
      <Petals count={18} />
    </div>
  );
}
