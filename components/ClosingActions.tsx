"use client";

import { useEffect, useState } from "react";
import { useMusic } from "./MusicProvider";

const MAPS = "https://maps.app.goo.gl/UmSTpgsvzNf1jgkM9?g_st=aw";

export default function ClosingActions() {
  const { playing, started, start, toggle } = useMusic();
  const [wa, setWa] = useState("https://wa.me/");

  // Build the WhatsApp message once the page address is known
  useEffect(() => {
    const url = window.location.origin + window.location.pathname;
    const message = [
      "You are warmly invited to the wedding of Padma Kudral & Dr. Aditya Sannagowdru.",
      "",
      "Reception: 13 December 2026, Sunday, 7:30 PM",
      "Muhurtham: 14 December 2026, Monday, 9:05 AM \u2013 9:35 AM",
      "",
      "Venue: Nidhi Convention Hall, NH4 Service Road, Vidya Nagar, Davangere, Karnataka, India.",
      "Directions: " + MAPS,
      "",
      "Invitation: " + url,
      "- N M KUDRAL FAMILY",
    ].join("\n");
    setWa("https://wa.me/?text=" + encodeURIComponent(message));
  }, []);

  const onMusic = () => (started ? toggle() : start());

  return (
    <>
      {/* Sits over the "Get Directions" button in the picture */}
      <a
        className="ca ca-dir"
        href={MAPS}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get directions to Nidhi Convention Hall on Google Maps"
      />
      {/* Sits over the QR code in the picture */}
      <a
        className="ca ca-qr"
        href={MAPS}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Directions QR code, opens Google Maps"
      />

      {/* Replaces the music pill in the picture with a live one */}
      <button type="button" className="ca ca-music" onClick={onMusic} aria-pressed={playing}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l11-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="17" cy="16" r="3" />
        </svg>
        {playing ? "MUSIC: ON" : "MUSIC: OFF"}
      </button>

      <a className="ca ca-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Share this invitation on WhatsApp">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z" />
        </svg>
        WHATSAPP SHARE
      </a>
    </>
  );
}