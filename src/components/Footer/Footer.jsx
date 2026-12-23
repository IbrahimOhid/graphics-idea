const SHOP = {
  name: "Graphics Idea",
  tagline: "Printing and Suppliers",
};

const LINKS = [
  ["Services", "#services"],
  ["Crests", "#crests"],
  ["Contact", "#contact"],
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <img src="/logo.jpg" alt="" className="h-10 w-10 rounded-full" />
            <span className="font-display text-lg font-bold leading-tight">
              {SHOP.name}
              <span className="block text-xs font-semibold text-white/60">
                {SHOP.tagline}
              </span>
            </span>
          </div>

          <nav aria-label="Footer" className="flex gap-8">
            {LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="font-medium text-white/80 transition-colors hover:text-brand"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-6 text-center text-sm text-white/60 sm:flex-row sm:text-left">
          <p>
            &copy; {year} {SHOP.name}. All rights reserved.
          </p>
          <p>
            Developed and maintained by{" "}
            <a
              href="https://www.icoxtechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline-offset-4 hover:underline"
            >
              iCox Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
