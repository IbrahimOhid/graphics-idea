// ====== Edit these ======
const SHOP = {
  name: "Graphics Idea",
  whatsapp: "8801813929191", // country code + number, digits only
};


const OCCASIONS = ["Recognition", "Awards", "Souvenirs"];

const wa = (text) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

const btnDark =
  "inline-flex w-full items-center justify-center rounded-full bg-ink px-7 py-3 font-semibold text-white transition-colors hover:bg-brand hover:text-ink lg:w-auto";
const btnLine =
  "inline-flex w-full items-center justify-center rounded-full border-2 border-ink px-7 py-3 font-semibold transition-colors hover:bg-ink hover:text-white lg:w-auto";

const css = `
@keyframes cr-spin { to { transform: rotate(360deg); } }
@keyframes cr-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
.cr-spin { animation: cr-spin 50s linear infinite; }
.cr-float { animation: cr-float 5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .cr-spin, .cr-float { animation: none; } }
`;

const Crests = () => {
  return (
    <section id="crests" className="relative overflow-hidden bg-mist">
      <style>{css}</style>

      {/* Halftone dots, strongest behind the image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle,rgba(0,0,0,0.18)_1.2px,transparent_1.6px)] [background-size:18px_18px] [mask-image:linear-gradient(to_right,black,transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
        {/* Showcase */}
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div className="absolute inset-0 rounded-full bg-sky/40" />
          <div className="cr-spin absolute inset-3 rounded-full border-2 border-dashed border-ink/30" />
          <div className="absolute inset-8 rounded-full bg-brand" />
          <div className="absolute inset-11 flex items-center justify-center rounded-full bg-white p-6 shadow-xl">
            <img
              src="/crests.jpg"
              alt="Collection of crests in different designs"
              className="cr-float w-full object-contain"
            />
          </div>

          <span className="absolute left-0 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-lg">
            <span className="text-brand" aria-hidden="true">
              ◆
            </span>
            Crest collection
          </span>
          <span className="absolute bottom-6 right-0 z-10 rounded-full bg-brand px-4 py-2 text-sm font-bold text-ink shadow-lg">
            Ask for price
          </span>
        </div>

        {/* Copy */}
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight md:text-5xl md:leading-[1.1]">
            Crests That Honour Every <span className="text-brand">ACHIEVEMENT</span>.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-black/70">
            Choose from a range of crest designs for recognition, awards and
            souvenir gifts. Get in touch to see the designs and ask for prices.
          </p>

          <ul className="mt-7 flex flex-wrap gap-3">
            {OCCASIONS.map((o) => (
              <li
                key={o}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-semibold"
              >
                <span className="text-brand" aria-hidden="true">
                  ◆
                </span>
                {o}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-4 lg:flex-row">
            <a
              href={wa(
                `Hello ${SHOP.name}, I would like to know about your crests.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={btnDark}
            >
              Ask about crests on WhatsApp
            </a>
            <a href="#contact" className={btnLine}>
              View Recent Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Crests;
