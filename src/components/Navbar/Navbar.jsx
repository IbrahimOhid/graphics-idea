import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const NAV = [
  ["Services", "services"],
  ["Crests", "crests"],
  ["Contact", "contact"],
];

const SHOP = {
  name: "Graphics Idea",
  tagline: "Printing and Suppliers",
  phone: "+880 1813-929191",
};

const tel = `tel:${SHOP.phone.replace(/[^\d+]/g, "")}`;

const btnDark =
  "inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 font-semibold text-white transition-colors hover:bg-brand hover:text-ink";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Shadow after scrolling + highlight the section currently in view
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          setActive((cur) =>
            e.isIntersecting ? e.target.id : cur === e.target.id ? "" : cur,
          ),
        ),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-30 border-b bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "border-black/10 shadow-md" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="Graphics Idea logo"
            className="h-10 w-10 rounded-full"
          />
          <span className="font-display text-lg font-bold leading-tight">
            {SHOP.name}
            <span className="block text-xs font-semibold text-brand">
              {SHOP.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`border-b-2 py-1 font-medium transition-colors ${
                active === id
                  ? "border-brand"
                  : "border-transparent hover:border-black/30"
              }`}
            >
              {label}
            </a>
          ))}
          <a href={tel} className={btnDark + " !py-2"}>
            Call Now<span className="hidden lg:inline"></span>
          </a>
        </nav>

        <button
          className="rounded-md p-2 md:hidden"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          <span
            className={`block h-0.5 w-6 bg-ink transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`mt-1.5 block h-0.5 w-6 bg-ink transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`mt-1.5 block h-0.5 w-6 bg-ink transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="bg-ink px-5 pb-5 text-white md:hidden"
        >
          {NAV.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-3 border-b border-white/25 py-4 font-display text-xl font-semibold"
            >
              <span className="text-brand" aria-hidden="true">
                ◆
              </span>
              {label}
            </a>
          ))}
          <a
            href={tel}
            className="mt-5 flex items-center justify-center rounded-full bg-brand px-7 py-3 font-semibold text-ink"
          >
            Call 
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
