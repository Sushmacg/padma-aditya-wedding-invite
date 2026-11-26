import Scene from "./Scene";
import type { Sway } from "./Scene";

/* The lotus vine along the top edge sways gently. Lower "rot" to sway less. */
const SWAY: Sway[] = [
  {
    origin: "50% 0%",
    mask: "radial-gradient(ellipse 62% 14% at 50% 0%, #000 50%, transparent 100%)",
    rot: "0.8deg",
    delay: "0s",
  },
];

export default function CoupleScene() {
  return (
    <Scene
      src="/images/site/scene-3-couple.png"
      alt="Padma Kudral and Dr. Aditya Sannagowdru. Son of Smt. Anitha and Sri Divakar S., Davangere."
      sway={SWAY}
      petals={10}
      fadeOut
    />
  );
}