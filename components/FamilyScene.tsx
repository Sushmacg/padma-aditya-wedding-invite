import Scene from "./Scene";
import type { Sway } from "./Scene";

/* Four corners of the Family artwork: garland and lotuses at the top, lotuses at the bottom.
   "mask" feathers each copy so no edges show. Change "rot" to sway more or less. */
const SWAY: Sway[] = [
  {
    origin: "0% 0%",
    mask: "radial-gradient(ellipse 48% 22% at 0% 0%, #000 55%, transparent 100%)",
    rot: "1.2deg",
    delay: "0s",
  },
  {
    origin: "100% 0%",
    mask: "radial-gradient(ellipse 48% 22% at 100% 0%, #000 55%, transparent 100%)",
    rot: "1.2deg",
    delay: "1.2s",
  },
  {
    origin: "0% 100%",
    mask: "radial-gradient(ellipse 40% 24% at 0% 100%, #000 55%, transparent 100%)",
    rot: "1.6deg",
    delay: "0.6s",
  },
  {
    origin: "100% 100%",
    mask: "radial-gradient(ellipse 42% 28% at 100% 100%, #000 55%, transparent 100%)",
    rot: "1.6deg",
    delay: "1.8s",
  },
];

export default function FamilyScene() {
  return (
    <Scene
      src="/images/site/scene-2-family.png"
      alt="N M Kudral Family warmly invites you. Padma Kudral, daughter of Late Smt. Halamma and Late Sri Nagappa Kudral, Ranebennur."
      sway={SWAY}
      petals={12}
      fadeOut
    />
  );
}