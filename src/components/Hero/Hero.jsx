const btnDark =
  "inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 font-semibold text-white transition-colors hover:bg-brand hover:text-ink";
const btnLine =
  "inline-flex items-center justify-center rounded-full border-2 border-ink px-7 py-3 font-semibold transition-colors hover:bg-ink hover:text-white";

// Crop marks: the corner guides printers use when trimming a job
const marks = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

// Short labels so the chips never collide on the orbit
const ORBIT = [
  "Banner",
  "Pana Flex",
  "Sticker",
  "Reflective",
  "Signboard",
  "Poster",
  "Cards",
  "Memo",
  "Crests",
];

const chipStyles = [
  "bg-ink text-white",
  "bg-white text-ink border-2 border-ink",
  "bg-brand text-ink",
];

const css = `
@keyframes ig-orbit { to { transform: rotate(360deg); } }
@keyframes ig-counter { to { transform: rotate(-360deg); } }
@keyframes ig-pulse {
  0% { transform: translate(-50%, -50%) scale(1); opacity: .55; }
  100% { transform: translate(-50%, -50%) scale(1.75); opacity: 0; }
}
.ig-orbit { animation: ig-orbit 70s linear infinite; }
.ig-counter { animation: ig-counter 70s linear infinite; }
.ig-pulse { animation: ig-pulse 3.4s ease-out infinite; }
.ig:hover .ig-orbit, .ig:hover .ig-counter { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .ig-orbit, .ig-counter, .ig-pulse { animation: none; }
}
`;

const ServicesOrbit = () => (
  <div className="relative mx-auto w-full max-w-md p-6">
    <style>{css}</style>
    {marks.map((m) => (
      <span key={m} className={`absolute h-7 w-7 border-ink ${m}`} />
    ))}

    <div
      className="ig @container relative aspect-square w-full"
      style={{ "--r": "37cqw" }}
      role="img"
      aria-label="Infographic of our nine printing services: banner, pana flex, sticker, reflective sticker, signboard, poster, cards, memo and crests"
    >
      {/* Soft sky-blue rings, like the logo */}
      <div className="absolute left-1/2 top-1/2 h-[98cqw] w-[98cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/25" />
      <div className="absolute left-1/2 top-1/2 h-[74cqw] w-[74cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-ink/30" />

      {/* Pulse rings */}
      <div className="ig-pulse absolute left-1/2 top-1/2 h-[46cqw] w-[46cqw] rounded-full border-2 border-brand" />
      <div
        className="ig-pulse absolute left-1/2 top-1/2 h-[46cqw] w-[46cqw] rounded-full border-2 border-brand"
        style={{ animationDelay: "1.7s" }}
      />

      {/* Orbiting services */}
      <div className="ig-orbit absolute inset-0" aria-hidden="true">
        {ORBIT.map((label, i) => {
          const a = (360 / ORBIT.length) * i;
          return (
            <div
              key={label}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotate(${a}deg) translateY(calc(var(--r) * -1)) rotate(${-a}deg)`,
              }}
            >
              <div className="-translate-x-1/2 -translate-y-1/2">
                <div
                  className={`ig-counter whitespace-nowrap rounded-full px-[2.2cqw] py-[1.1cqw] text-[3.2cqw] font-semibold shadow-md ${
                    chipStyles[i % 3]
                  }`}
                >
                  {label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hub */}
      <div className="absolute left-1/2 top-1/2 flex h-[46cqw] w-[46cqw] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-ink text-center text-white shadow-xl ring-[1.6cqw] ring-brand/40">
        <span className="font-display text-[15cqw] font-extrabold leading-none text-brand">
          9
        </span>
        <span className="mt-[1cqw] text-[3.6cqw] font-semibold leading-tight">
          Printing Services
        </span>
      </div>
    </div>
  </div>
);

const Hero = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-mist">
        {/* Halftone dots, fading out toward the left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle,rgba(0,0,0,0.18)_1.2px,transparent_1.6px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,black,transparent_65%)]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.15fr_1fr] md:py-12">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.15] tracking-tight md:text-6xl md:leading-[1.1]">
              From banners to crests,{" "}
              <span className="text-brand">
                all your printing under one roof.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-black/70">
              Digital banners, stickers, signboards, visiting cards and much
              more, printed in true-to-life color.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#services" className={btnDark}>
                View our services
              </a>
              <a href="#contact" className={btnLine}>
                Contact us
              </a>
            </div>
          </div>

          <ServicesOrbit />
        </div>
      </section>
    </>
  );
};

export default Hero;
