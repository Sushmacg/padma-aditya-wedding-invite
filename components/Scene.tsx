"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode, SyntheticEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* A softly moving part of the artwork: a feathered copy of the scene image.
   kind "sway" rocks a corner a tiny bit; kind "flicker" makes a flame flicker. */
export type Sway = {
  origin: string;
  mask: string;
  rot: string;
  delay?: string;
  kind?: "sway" | "flicker";
};

type SceneProps = {
  src: string;
  alt: string;
  sway?: Sway[];
  petals?: number; // not used any more (petals now fall over the whole page)
  fadeOut?: boolean; // not used any more (scenes join without fading)
  tall?: boolean; // not used any more (all scenes share one column width)
  children?: ReactNode;
};

export default function Scene({ src, alt, sway = [], children }: SceneProps) {
  const root = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Use the real image shape so the scene is never stretched or cropped
  const applyShape = useCallback((img: HTMLImageElement) => {
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      root.current?.style.setProperty("--ar", String(img.naturalWidth / img.naturalHeight));
      setLoaded(true);
    }
  }, []);

  const onLoad = (e: SyntheticEvent<HTMLImageElement>) => applyShape(e.currentTarget);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) applyShape(img);
  }, [applyShape]);

  // Scroll animation: a light sweep, and the side backdrop drifts (parallax)
  useEffect(() => {
    if (!loaded || !root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const section = root.current;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(section);

      gsap.fromTo(
        q(".sc-sheen"),
        { xPercent: -120 },
        {
          xPercent: 220,
          duration: 2.2,
          ease: "power2.inOut",
          scrollTrigger: { trigger: section, start: "top 70%", once: true },
        }
      );

      gsap.fromTo(
        q(".sc-backdrop"),
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, section);

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [loaded]);

  return (
    <section ref={root} className="sc-section" data-loaded={loaded}>
      {/* Blurred copy of the same artwork fills the sides on wide screens */}
      <div className="sc-backdrop" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" />
      </div>

      <div className="sc-fade">
        <div className="sc-box">
          <div className="sc-parallax">
            <div className="sc-zoom">
              {/* eslint-disable @next/next/no-img-element */}
              <img ref={imgRef} className="sc-img" src={src} alt={alt} onLoad={onLoad} />
              {sway.map((s, i) => (
                <img
                  key={i}
                  className={`sc-sway${s.kind === "flicker" ? " sc-flicker" : ""}`}
                  src={src}
                  alt=""
                  aria-hidden="true"
                  style={
                    {
                      "--origin": s.origin,
                      "--mask": s.mask,
                      "--rot": s.rot,
                      "--delay": s.delay ?? "0s",
                    } as CSSProperties
                  }
                />
              ))}
              {/* eslint-enable @next/next/no-img-element */}
              <span className="sc-sheen" aria-hidden="true" />
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}