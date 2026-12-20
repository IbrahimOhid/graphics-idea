// ====== Edit these ======
const SHOP = {
  name: "Graphics Idea",
  phone: "+880 1813-929191",
  whatsapp: "8801813929191", 
};
const FACEBOOK_ALBUM =
  "https://www.facebook.com/profile.php?id=100083328459849&sk=photos"; 


const SERVICES = [
  "Digital Banner (PVC)",
  "Pana Flex Print, Reverse",
  "Solvent Sticker",
  "Reflective Sticker",
  "Lighting Signboard",
  "Poster, Leaflet",
  "Visiting Card",
  "Cash Memo, Invoice",
  "Crests",
];

const wa = (text) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

const dots =
  "pointer-events-none absolute inset-0 [background-image:radial-gradient(circle,rgba(0,0,0,0.16)_1.2px,transparent_1.6px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,black,transparent_70%)]";

const Services = () => {
  return (
    <section id="services" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold leading-tight md:text-5xl">
            Our Services
          </h2>
          <p className="mt-3 text-lg text-white/70">
            All kinds of printing work, done in real colour. Tap a service to
            order it on WhatsApp.
          </p>
        </div>

        <ul className="mt-10 grid gap-x-16 md:grid-cols-2">
          {SERVICES.map((name) => (
            <li key={name}>
              <a
                href={wa(`Hello ${SHOP.name}, I would like to order: ${name}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline gap-4 border-b border-white/25 py-4 transition-colors hover:border-brand"
              >
                <span className="text-brand" aria-hidden="true">
                  ◆
                </span>
                <span className="font-display text-xl font-semibold md:text-2xl">
                  {name}
                </span>
                <span className="ml-auto text-sm font-medium  transition-colors text-brand">
                  Order Now →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {/* Recent Work: opens the Facebook album */}
          <a
            href={FACEBOOK_ALBUM}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col overflow-hidden rounded-3xl bg-mist p-8 text-ink md:p-10"
          >
            <div aria-hidden="true" className={dots} />
            <div className="relative flex h-full flex-col">
              <h3 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
                Recent Work
              </h3>
              <p className="mt-3 max-w-sm text-lg text-black/70">
                See our latest banners, signboards, cards and crests in our
                Facebook album.
              </p>
              <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-semibold transition-colors group-hover:bg-ink group-hover:text-white">
                View album on Facebook
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </a>

          {/* Order Now: opens WhatsApp */}
          <div className="relative flex flex-col overflow-hidden rounded-3xl bg-brand p-8 text-ink md:p-10">
            <div aria-hidden="true" className={dots} />
            <div className="relative flex h-full flex-col">
              <h3 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
                Order Now
              </h3>
              <p className="mt-3 max-w-sm text-lg text-black/80">
                Message us on WhatsApp with what you need and we will get back
                to you.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={wa(
                    `Hello ${SHOP.name}, I would like to place an order.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
                  </svg>
                  Order on WhatsApp
                </a>
                <span className="font-semibold">{SHOP.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
