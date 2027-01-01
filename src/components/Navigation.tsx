import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Menu, X } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = ["About", "Skills", "Experience", "Projects", "Contact"];

  const scrollTo = (name: string) => {
    document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const resumeButton = (
    <Button variant="outline" size="sm" onClick={() => window.open(`${import.meta.env.BASE_URL}resume.pdf`, "_blank")} className="rounded-full border-white/10 bg-slate-900/70 text-slate-300 hover:bg-slate-900/60">
      <Download className="mr-2 h-4 w-4" /> Resume
    </Button>
  );

  return (
    <nav className={"fixed left-1/2 top-3 z-50 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 rounded-full border px-3 transition-all duration-300 " + (scrolled ? "border-white/10 bg-slate-900/70/90 shadow-lg shadow-slate-900/5 backdrop-blur-xl" : "border-transparent bg-slate-900/70/70 backdrop-blur-md")}>
      <div className="flex h-12 items-center justify-between">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-sm font-semibold text-white transition-transform hover:scale-105">
          AD
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item)} className="rounded-full px-3 py-2 text-sm text-slate-500 transition-colors hover:bg-slate-900/70/5 hover:text-slate-50">
              {item}
            </button>
          ))}
        </div>

        <div className="hidden md:block">{resumeButton}</div>

        <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className="rounded-full text-slate-300 md:hidden" aria-label="Toggle menu">
          {isOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 px-2 pb-3 pt-2 md:hidden">
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item)} className="block w-full rounded-xl px-3 py-2.5 text-left text-sm text-slate-300 hover:bg-slate-900/60 hover:text-slate-50">
              {item}
            </button>
          ))}
          <div className="mt-2">{resumeButton}</div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
