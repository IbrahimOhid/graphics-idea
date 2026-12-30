
import {
  Image,
  Printer,
  Sticker,
  Lightbulb,
  FileText,
  CreditCard,
  ReceiptText,
  Award,
  ArrowUpRight,
  MessageCircle,
  Palette
} from "lucide-react";

import { FaFacebookF } from "react-icons/fa6"; 

// ====== Edit these ======
const SHOP = {
  name: "Graphics Idea",
  phone: "+880 1813-929191",
  whatsapp: "8801813929191",
};

const FACEBOOK_ALBUM =
  "https://www.facebook.com/profile.php?id=100083328459849&sk=photos";

const SERVICES = [
  {
    name: "Digital Banner (PVC)",
    icon: Image,
    description: "High-quality digital banner printing.",
  },
  {
    name: "Pana Flex Print, Reverse",
    icon: Printer,
    description: "Premium pana flex and reverse printing.",
  },
  {
    name: "Solvent Sticker",
    icon: Sticker,
    description: "Durable solvent sticker printing.",
  },
  {
    name: "Reflective Sticker",
    icon: Lightbulb,
    description: "High-visibility reflective stickers.",
  },
  {
    name: "Lighting Signboard",
    icon: Lightbulb,
    description: "Attractive illuminated signboards.",
  },
  {
    name: "Poster, Leaflet",
    icon: FileText,
    description: "Creative poster and leaflet printing.",
  },
  {
    name: "Visiting Card",
    icon: CreditCard,
    description: "Professional business card printing.",
  },
  {
    name: "Cash Memo, Invoice",
    icon: ReceiptText,
    description: "Custom cash memo and invoice printing.",
  },
  {
    name: "Crests",
    icon: Award,
    description: "Customized crests and award printing.",
  },
];

const wa = (text) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

const Services = () => {
  return (
    <section id="services" className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">
            <Palette size={16} />
            What We Offer
          </span>

          <h2 className="mt-5 font-display text-3xl font-bold leading-tight md:text-5xl">
            Our Services
          </h2>

          <p className="mt-4 text-base leading-7 text-white/65 md:text-lg">
            All kinds of printing work, done in real colour. Choose your service
            and order directly through WhatsApp.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            return (
              <a
                key={service.name}
                href={wa(
                  `Hello ${SHOP.name}, I would like to order: ${service.name}`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:bg-white/[0.08] hover:shadow-xl hover:shadow-brand/5"
              >
                {/* Number */}
                <span className="absolute right-5 top-5 text-xs font-bold text-white/20">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                  <Icon size={28} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="mt-6">
                  <h3 className="font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-brand">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/50">
                    {service.description}
                  </p>
                </div>

                {/* Order Button - Always Bottom Aligned */}
                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-sm font-bold text-brand">
                    Order Now
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-brand transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom CTA Buttons */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {/* Recent Work */}
          <a
            href={FACEBOOK_ALBUM}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl bg-mist p-7 text-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-9"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand/10 blur-2xl" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-white">
                <FaFacebookF size={25} />
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold md:text-3xl">
                Our Recent Work
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-black/60 md:text-base">
                Explore our latest banners, signboards, visiting cards and
                creative printing projects.
              </p>
            </div>

            <div className="relative mt-6 flex w-fit items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-all group-hover:bg-brand group-hover:text-ink">
              View Our Work
              <ArrowUpRight size={18} />
            </div>
          </a>

          {/* WhatsApp Order */}
          <div className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl bg-brand p-7 text-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-9">
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/20 blur-2xl" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-white">
                <MessageCircle size={25} />
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold md:text-3xl">
                Order Now
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-black/70 md:text-base">
                Have a printing project in mind? Contact us directly on WhatsApp
                for orders and inquiries.
              </p>
            </div>

            <div className="relative mt-6 flex flex-wrap items-center gap-4">
              <a
                href={wa(`Hello ${SHOP.name}, I would like to place an order.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-all hover:bg-white hover:text-ink"
              >
                <MessageCircle size={19} />
                Order on WhatsApp
                <ArrowUpRight size={17} />
              </a>

              <span className="text-sm font-bold">{SHOP.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
