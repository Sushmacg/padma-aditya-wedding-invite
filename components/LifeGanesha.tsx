const SRC = "/images/site/ganesha.png";

/* Your Ganesha cutout laid over the baked-in Ganesha, so it can breathe,
   blink and sway. Decorative only: the scene image already has the alt text. */
export default function LifeGanesha() {
  return (
    <div className="life-ganesha" aria-hidden="true">
      <div className="lg-breathe">
        {/* eslint-disable @next/next/no-img-element */}
        <img className="lg-body" src={SRC} alt="" />
        <img className="lg-ear lg-ear-l" src={SRC} alt="" />
        <img className="lg-ear lg-ear-r" src={SRC} alt="" />
        {/* eslint-enable @next/next/no-img-element */}
        <span className="lg-glow" />
        <span className="lg-lid lg-lid-l" />
        <span className="lg-lid lg-lid-r" />
      </div>
    </div>
  );
}