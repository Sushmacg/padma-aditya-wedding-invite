"use client";

import { useEffect, useState } from "react";
import MusicProvider from "./MusicProvider";
import Opening from "./Opening";
import Story from "./Story";
import type { Track } from "./tracks";
import { cormorant, cinzel } from "../app/fonts";
import "../app/wedding.css";
import "../app/ganesha.css";
import "../app/story.css";

export default function Invitation({ tracks }: { tracks: Track[] }) {
  const [entered, setEntered] = useState(false);
  const [openingGone, setOpeningGone] = useState(false);

  // No scrolling while the opening is still on screen
  useEffect(() => {
    document.body.style.overflow = openingGone ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openingGone]);

  const handleEnter = () => {
    setEntered(true); // the story appears underneath
    window.setTimeout(() => setOpeningGone(true), 3600); // after the opening has lifted away
  };

  return (
    <MusicProvider tracks={tracks}>
      <div className={`${cormorant.variable} ${cinzel.variable} wedding-root`}>
        {entered && <Story active={openingGone} />}
        {!openingGone && <Opening onEnter={handleEnter} />}
      </div>
    </MusicProvider>
  );
}