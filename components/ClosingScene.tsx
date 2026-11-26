import Scene from "./Scene";
import type { Sway } from "./Scene";
import ClosingActions from "./ClosingActions";

/* The marigold garlands in the bottom corners sway gently. */
const SWAY: Sway[] = [
  {
    origin: "0% 100%",
    mask: "radial-gradient(ellipse 34% 20% at 0% 100%, #000 50%, transparent 100%)",
    rot: "1.4deg",
    delay: "0s",
  },
  {
    origin: "100% 100%",
    mask: "radial-gradient(ellipse 34% 20% at 100% 100%, #000 50%, transparent 100%)",
    rot: "1.4deg",
    delay: "1.4s",
  },
];

export default function ClosingScene() {
  return (
    <Scene
      src="/images/site/scene-5-closing.png"
      alt="Your presence matters to us. Padma and Dr. Aditya, N M Kudral Family. Nidhi Convention Hall, NH4 Service Road, Vidya Nagar, Davangere, Karnataka, India."
      sway={SWAY}
      petals={14}
    >
      <ClosingActions />
    </Scene>
  );
}