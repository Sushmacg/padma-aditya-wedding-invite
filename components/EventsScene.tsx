import Scene from "./Scene";
import type { Sway } from "./Scene";
import Countdown from "./Countdown";

/* Original garland sway with a softer sacred flame flicker */
const SWAY: Sway[] = [
  {
    origin: "0% 0%",
    mask: "radial-gradient(ellipse 34% 14% at 0% 0%, #000 50%, transparent 100%)",
    rot: "1.2deg",
    delay: "0s",
  },
  {
    origin: "100% 0%",
    mask: "radial-gradient(ellipse 34% 14% at 100% 0%, #000 50%, transparent 100%)",
    rot: "1.2deg",
    delay: "1.2s",
  },
  {
    kind: "flicker",
    origin: "49.7% 70%",
    mask: "radial-gradient(ellipse 8% 4% at 49.7% 67%, #000 50%, transparent 100%)",
    rot: "0.6deg",
    delay: "0.5s",
  },
];

export default function EventsScene() {
  return (
    <Scene
      src="/images/site/scene-4-events.png"
      alt="Reception on 13 December 2026, Sunday, 7:30 PM. Muhurtham on 14 December 2026, Monday, 9:05 AM to 9:35 AM."
      sway={SWAY}
      petals={10}
      fadeOut
      tall
    >
      <Countdown />
    </Scene>
  );
}
