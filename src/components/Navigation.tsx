import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Experience", href: "#experience" },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto max-w-5xl rounded-[1.6rem] border px-3 transition-[background-color,border-color,box-shadow] duration-300",
          scrolled || open ? "glass border-white/10" : "border-transparent bg-transparent",
        )}
      >
        <div className="flex h-14 items-center justify-between">
          <a href="#top" onClick={close} className="flex items-center gap-2.5 rounded-full pl-1 pr-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-glow text-xs font-semibold text-white">
              AD
            </span>
            <span className="text-sm font-semibold text-slate-100">Arpit Dwivedi</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="rounded-full px-3.5 py-2 text-sm text-slate-400 transition-colors hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={close}
              className="btn-primary hidden rounded-full px-4 py-2 text-sm font-semibold text-white sm:inline-flex"
            >
              Let's talk
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 hover:text-white md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <ul id="mobile-menu" className="border-t border-white/10 px-1 pb-3 pt-2 md:hidden">
            {[...NAV_ITEMS, { label: "Contact", href: "#contact" }].map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={close} className="block rounded-xl px-3 py-3 text-[15px] text-slate-200 hover:bg-white/5">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
