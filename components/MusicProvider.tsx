"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Track } from "./tracks";

type MusicContextValue = {
  playing: boolean;
  started: boolean;
  start: () => void;
  toggle: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside MusicProvider");
  return ctx;
}

export default function MusicProvider({
  tracks,
  children,
}: {
  tracks: Track[];
  children: ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tracksRef = useRef<Track[]>(tracks);
  const indexRef = useRef(0);
  const failsRef = useRef(0);
  const loadRef = useRef<(i: number, autoplay: boolean) => void>(() => {});
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    tracksRef.current = tracks;
  }, [tracks]);

  // Load one song, jump to its start second, and optionally play it
  const load = useCallback((i: number, autoplay: boolean) => {
    const audio = audioRef.current;
    const list = tracksRef.current;
    if (!audio || list.length === 0) return;
    const n = ((i % list.length) + list.length) % list.length;
    indexRef.current = n;
    setIndex(n);

    const track = list[n];
    audio.src = track.src;
    if (track.startAt > 0) {
      audio.addEventListener(
        "loadedmetadata",
        () => {
          try {
            audio.currentTime = track.startAt;
          } catch {
            /* ignore */
          }
        },
        { once: true }
      );
    }
    audio.load();
    if (autoplay) {
      audio
        .play()
        .then(() => {
          failsRef.current = 0;
          setPlaying(true);
        })
        .catch(() => {
          /* a missing file is handled by the "error" event below */
        });
    }
  }, []);

  useEffect(() => {
    loadRef.current = load;
  }, [load]);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "auto";
    audioRef.current = audio;

    // Song finished: next one (after the last, back to the first; with one song it repeats)
    const onEnded = () => loadRef.current(indexRef.current + 1, true);
    // Song missing or unplayable: skip it (stop if every song fails)
    const onError = () => {
      failsRef.current += 1;
      if (failsRef.current < tracksRef.current.length) {
        loadRef.current(indexRef.current + 1, true);
      } else {
        setPlaying(false);
      }
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => {
      if (!audio.ended) setPlaying(false);
    };

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Called only from the "Open Invitation" click, so music never autoplays.
  const start = useCallback(() => {
    setStarted(true);
    failsRef.current = 0;
    load(0, true);
  }, [load]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.src) {
      start();
      return;
    }
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, [start]);

  const next = useCallback(() => {
    failsRef.current = 0;
    load(indexRef.current + 1, true);
  }, [load]);

  const prev = useCallback(() => {
    failsRef.current = 0;
    load(indexRef.current - 1, true);
  }, [load]);

  const many = tracks.length > 1;
  const title = tracks[Math.min(index, tracks.length - 1)]?.title ?? "";

  return (
    <MusicContext.Provider value={{ playing, started, start, toggle }}>
      {children}
      {started && (
        <div className="music-player" role="group" aria-label="Music player">
          {many && (
            <button type="button" className="mp-btn" onClick={prev} aria-label="Previous song">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <rect x="5" y="5" width="3" height="14" rx="1" />
                <path d="M19 5v14L9 12z" />
              </svg>
            </button>
          )}
          <button
            type="button"
            className="mp-btn mp-main"
            onClick={toggle}
            aria-pressed={playing}
            aria-label={playing ? "Pause music" : "Play music"}
          >
            {playing ? (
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
          {many && (
            <button type="button" className="mp-btn" onClick={next} aria-label="Next song">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <rect x="16" y="5" width="3" height="14" rx="1" />
                <path d="M5 5v14l10-7z" />
              </svg>
            </button>
          )}
          <span className="mp-title" aria-live="polite">
            {title}
          </span>
        </div>
      )}
    </MusicContext.Provider>
  );
}