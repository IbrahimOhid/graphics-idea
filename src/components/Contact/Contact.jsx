// ====== Edit these ======
const SHOP = {
  name: "Graphics Idea",
  phone: "+880 1813-929191",
  whatsapp: "8801813929191", // country code + number, digits only
  email: "g.ideacox@gmail.com",
  address: "Rahela Complex, next to Badarmokam Mosque, Sadar, Cox's Bazar.",
};
// ========================

const tel = `tel:${SHOP.phone.replace(/[^\d+]/g, "")}`;
const whatsapp = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(
  `Hello ${SHOP.name}, I would like to place an order.`,
)}`;
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${SHOP.name}, ${SHOP.address}`,
)}`;

const ICONS = {
  phone:
    "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z",
  mail: "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z",
  pin: "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z",
  chat: "M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z",
};

const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    className={`${className} fill-current`}
    aria-hidden="true"
  >
    <path d={ICONS[name]} />
  </svg>
);

const rows = [
  { label: "Call us", value: SHOP.phone, href: tel, icon: "phone" },
  {
    label: "Email",
    value: SHOP.email,
    href: `mailto:${SHOP.email}`,
    icon: "mail",
  },
  { label: "Visit us", value: SHOP.address, icon: "pin" },
];

const marks = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

const Contact = () => {
  return (
    <section id="contact" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink p-8 text-white md:p-14">
          {/* Decoration: halftone dots + orange glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle,rgba(255,255,255,0.16)_1.2px,transparent_1.6px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,black,transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-brand/25 blur-2xl"
          />

          <div className="relative grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight md:text-5xl md:leading-[1.1]">
                Ready to order? Let&rsquo;s talk.
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/70">
                Call us, message us on WhatsApp or visit our shop to place an
                order or ask for a price.
              </p>

              <dl className="mt-8">
                {rows.map(({ label, value, href, icon }) => {
                  const body = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                        <Icon name={icon} />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-white/60">
                          {label}
                        </span>
                        <span className="block text-lg font-medium">
                          {value}
                        </span>
                      </span>
                    </>
                  );
                  return (
                    <div key={label} className="border-b border-white/20">
                      <dt className="sr-only">{label}</dt>
                      <dd>
                        {href ? (
                          <a
                            href={href}
                            className="flex items-center gap-4 py-4 transition-colors hover:text-brand"
                          >
                            {body}
                          </a>
                        ) : (
                          <div className="flex items-center gap-4 py-4">
                            {body}
                          </div>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-8 flex flex-col gap-4 lg:flex-row">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-ink transition-colors hover:bg-white lg:w-auto"
                >
                  <Icon name="chat" />
                  Chat on WhatsApp
                </a>
                <a
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3 font-semibold transition-colors hover:bg-white hover:text-ink lg:w-auto"
                >
                  <Icon name="pin" />
                  Get directions
                </a>
              </div>
            </div>

            {/* QR card with print crop marks */}
            <div className="relative mx-auto w-full max-w-[15rem] p-5">
              {marks.map((m) => (
                <span
                  key={m}
                  className={`absolute h-6 w-6 border-brand ${m}`}
                />
              ))}
              <div className="rounded-2xl bg-white p-4 text-center text-ink shadow-xl">
                <img src="/qr.jpg" alt="QR code" className="w-full" />
                <p className="mt-2 font-display text-lg font-bold">Scan Here</p>
                <p className="text-sm text-black/60">Use your phone camera</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
