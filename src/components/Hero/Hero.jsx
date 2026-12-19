const SHOP = {
  name: "Graphics Idea",
  phone: "+880 1813-929191",
  address: "Rahela Complex, next to Badarmokam Mosque, Sadar, Cox's Bazar.",
};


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
              <span className="text-brand">all your printing under one roof.</span>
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

          <div className="relative mx-auto w-full max-w-sm p-8">
            {marks.map((m) => (
              <span key={m} className={`absolute h-7 w-7 border-ink ${m}`} />
            ))}
            <img
              src="/logo.jpg"
              alt={`${SHOP.name} logo`}
              className="w-full rounded-full shadow-xl"
            />
          </div>
        </div>
      </section>

      <div className="bg-brand">
        <p className="mx-auto max-w-6xl px-5 py-3 text-center font-display text-lg font-bold">
          Real Colour printing: bright, accurate color on every job
        </p>
      </div>
    </>
  );
};

export default Hero;
