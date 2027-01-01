import { useEffect, useRef, useState } from "react";
import { BarChart3, Eye, Home, PieChart, User } from "lucide-react";
import { cn } from "@/lib/utils";

// Decorative iPhone showing an investing app's Home screen in iOS dark mode.
// Body follows iPhone 16 Pro proportions (71.5 × 149.6 mm). Prices are made
// up and drift slightly; the ticker pauses when off screen, when the tab is
// hidden, or when the visitor prefers reduced motion. The screen content also
// auto-scrolls (CSS transform, see .phone-scroll in index.css) to reveal the
// whole list and a closing card, then scrolls back.

type Quote = { symbol: string; name: string; price: number; change: number };
type Row = Quote & { flash?: "up" | "down"; tick: number };

// Reference data lives outside state: stale state (e.g. after a hot reload)
// can never corrupt the numbers the ticker pulls back towards.
const QUOTES: Quote[] = [
  { symbol: "AAPL", name: "Apple", price: 231.42, change: 0.84 },
  { symbol: "NVDA", name: "NVIDIA", price: 142.18, change: 2.31 },
  { symbol: "BTC", name: "Bitcoin", price: 96412.5, change: -0.62 },
  { symbol: "MSFT", name: "Microsoft", price: 428.9, change: 0.37 },
  { symbol: "ETH", name: "Ethereum", price: 3388.2, change: -1.12 },
  { symbol: "TSLA", name: "Tesla", price: 251.07, change: 1.46 },
];
const BASE = Object.fromEntries(QUOTES.map((q) => [q.symbol, q.price]));

const format = (price: number) =>
  price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// iOS dark-mode system colours
const IOS = {
  bg: "#000000",
  grouped: "#1c1c1e",
  separator: "#38383a",
  secondary: "#8e8e93",
  blue: "#0a84ff",
  green: "#30d158",
  red: "#ff453a",
};

const Sparkline = ({ up }: { up: boolean }) => (
  <svg viewBox="0 0 44 18" className="h-[16px] w-10 shrink-0" aria-hidden="true">
    <path
      d={up ? "M1 15 L7 13 L13 14 L19 9 L25 10 L31 6 L37 7 L43 3" : "M1 3 L7 5 L13 4 L19 9 L25 8 L31 12 L37 11 L43 15"}
      fill="none"
      stroke={up ? IOS.green : IOS.red}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const StatusIcons = () => (
  <div className="flex items-center gap-[4px] text-white">
    <svg viewBox="0 0 18 12" className="h-[8px] w-[12px]" fill="currentColor" aria-hidden="true">
      <rect x="0" y="8" width="3" height="4" rx="0.8" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
      <rect x="10" y="3" width="3" height="9" rx="0.8" />
      <rect x="15" y="0" width="3" height="12" rx="0.8" />
    </svg>
    <svg viewBox="0 0 16 12" className="h-[8px] w-[11px]" fill="currentColor" aria-hidden="true">
      <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.2 10.2 0 0 0 8 .4 10.2 10.2 0 0 0 .8 3.3L2 4.6a8.5 8.5 0 0 1 6-2.4Z" />
      <path d="M8 5.6c1.4 0 2.7.5 3.7 1.4L13 5.7a7 7 0 0 0-10 0L4.3 7A5.3 5.3 0 0 1 8 5.6Z" />
      <path d="M8 9c.6 0 1.1.2 1.5.6L8 11.2 6.5 9.6c.4-.4.9-.6 1.5-.6Z" />
    </svg>
    <svg viewBox="0 0 27 13" className="h-[9px] w-[19px]" aria-hidden="true">
      <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" strokeOpacity="0.4" />
      <rect x="2.2" y="2.2" width="17" height="8.6" rx="2" fill="currentColor" />
      <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" fillOpacity="0.4" />
    </svg>
  </div>
);

// Smooth portfolio curve for the balance card.
const AREA = "M0 34 C 12 30, 20 32, 30 27 S 48 22, 58 24 S 76 14, 88 16 S 106 8, 120 6";

const PortfolioCard = () => (
  <div className="rounded-[13px] p-3" style={{ background: IOS.grouped }}>
    <div className="flex items-center justify-between">
      <span className="text-[10px] font-medium" style={{ color: IOS.secondary }}>Portfolio value</span>
      <Eye className="h-3 w-3" style={{ color: IOS.secondary }} />
    </div>
    <p className="tabular mt-1 text-[20px] font-semibold leading-6 tracking-[-0.02em] text-white">$24,816.40</p>
    <p className="tabular text-[10px] font-medium" style={{ color: IOS.green }}>+$304.12 (1.24%) today</p>
    <svg viewBox="0 0 120 40" preserveAspectRatio="none" className="mt-2 h-10 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="phone-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={IOS.green} stopOpacity="0.35" />
          <stop offset="100%" stopColor={IOS.green} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${AREA} L120 40 L0 40 Z`} fill="url(#phone-area)" />
      <path d={AREA} fill="none" stroke={IOS.green} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
    </svg>
    <div className="mt-1.5 flex justify-between text-[8.5px] font-medium" style={{ color: IOS.secondary }}>
      {["1D", "1W", "1M", "1Y", "All"].map((range) => (
        <span key={range} className={cn("rounded-full px-1.5 py-[1px]", range === "1D" && "bg-white/10 text-white")}>
          {range}
        </span>
      ))}
    </div>
  </div>
);

const PhoneWatchlist = () => {
  const [rows, setRows] = useState<Row[]>(() => QUOTES.map((q) => ({ ...q, tick: 0 })));
  const ref = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // How far the content must travel to show its bottom edge. Measured, not
  // hard-coded, so it stays right at every phone width.
  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content || !("ResizeObserver" in window)) return;
    const measure = () => {
      const distance = Math.max(0, content.scrollHeight - viewport.clientHeight);
      content.style.setProperty("--phone-scroll", `${distance}px`);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let onScreen = true;
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            // Direct style write: pausing the scroll needs no React re-render.
            contentRef.current?.style.setProperty("animation-play-state", onScreen ? "running" : "paused");
          })
        : null;
    if (ref.current) observer?.observe(ref.current);

    const timer = window.setInterval(() => {
      if (!onScreen || document.hidden) return;
      setRows((current) => {
        const index = Math.floor(Math.random() * current.length);
        return current.map((row, i) => {
          if (i !== index) return row;
          const base = BASE[row.symbol];
          // Small random step, pulled back towards the reference price so a
          // long visit never drifts far from believable numbers.
          const drift = (Math.random() - 0.5) * 0.005 + ((base - row.price) / base) * 0.2;
          return {
            ...row,
            price: row.price * (1 + drift),
            change: row.change + drift * 100,
            flash: drift >= 0 ? "up" : "down",
            tick: row.tick + 1,
          };
        });
      });
    }, 1400);

    return () => {
      window.clearInterval(timer);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto w-[min(272px,72vw)] select-none">
      {/* ambient light behind the device */}
      <div className="absolute -inset-12 rounded-full bg-[radial-gradient(closest-side,hsl(235_100%_65%/0.30),transparent)] blur-2xl" />

      {/* side buttons: action + volume on the left, power and camera control on the right */}
      {[
        "-left-[2px] top-[18%] h-[4.5%] rounded-l-sm",
        "-left-[2px] top-[26%] h-[8.5%] rounded-l-sm",
        "-left-[2px] top-[37%] h-[8.5%] rounded-l-sm",
        "-right-[2px] top-[27%] h-[13%] rounded-r-sm",
        "-right-[2px] top-[55%] h-[7%] rounded-r-sm opacity-70",
      ].map((position) => (
        <span key={position} className={cn("absolute w-[3px] bg-gradient-to-b from-[#6b707c] to-[#3a3e47]", position)} />
      ))}

      {/* titanium band: iPhone 16 Pro body is 71.5 × 149.6 mm */}
      <div
        className="relative aspect-[715/1496] rounded-[18%/8.6%] p-[3px] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)]"
        style={{ background: "linear-gradient(140deg, #8a8f9a 0%, #3b3f48 18%, #1d1f25 45%, #2e3139 70%, #7d828d 100%)" }}
      >
        {/* black glass bezel */}
        <div className="h-full w-full rounded-[17%/8.1%] bg-black p-[3.4%] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
          {/* screen */}
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[14%/6.6%]" style={{ background: IOS.bg }}>
            {/* status bar + Dynamic Island */}
            <div className="relative flex h-[6.5%] shrink-0 items-center justify-between px-[9%] pt-[2.5%]">
              <span className="text-[10px] font-semibold tracking-tight text-white">9:41</span>
              <span className="absolute left-1/2 top-[34%] h-[50%] w-[31%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/[0.04]" />
              <StatusIcons />
            </div>

            <div ref={viewportRef} className="phone-viewport relative min-h-0 flex-1 overflow-hidden">
            <div ref={contentRef} className="phone-scroll px-[5.5%] pb-3 pt-[4%]">
              {/* large title */}
              <div className="flex items-end justify-between">
                <p className="text-[21px] font-bold leading-tight tracking-[-0.02em] text-white">Home</p>
                <span className="mb-1 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#4c8dff] to-[#8b7cff] text-[8.5px] font-semibold text-white">
                  AD
                </span>
              </div>

              <div className="mt-2.5">
                <PortfolioCard />
              </div>

              {/* section header */}
              <div className="mt-3 flex items-baseline justify-between px-1">
                <span className="text-[13px] font-semibold text-white">Watchlist</span>
                <span className="text-[10px]" style={{ color: IOS.blue }}>See all</span>
              </div>

              {/* inset grouped list */}
              <ul className="mt-1.5 overflow-hidden rounded-[13px]" style={{ background: IOS.grouped }}>
                {rows.map((row, i) => {
                  const up = row.change >= 0;
                  return (
                    <li
                      key={`${row.symbol}-${row.tick}`}
                      className={cn(
                        "relative flex items-center gap-2 px-3 py-[6px]",
                        row.flash === "up" && "tick-up",
                        row.flash === "down" && "tick-down",
                      )}
                    >
                      {i > 0 && <span className="absolute left-3 right-0 top-0 h-px" style={{ background: IOS.separator }} />}
                      <div className="min-w-0 flex-1">
                        <p className="text-[11.5px] font-semibold leading-4 text-white">{row.symbol}</p>
                        <p className="truncate text-[9.5px] leading-[14px]" style={{ color: IOS.secondary }}>{row.name}</p>
                      </div>
                      <Sparkline up={up} />
                      <div className="tabular w-[60px] text-right">
                        <p className="text-[11px] font-medium leading-4 text-white">{format(row.price)}</p>
                        <span
                          className="mt-0.5 inline-block min-w-[44px] rounded-[5px] px-1 text-center text-[9.5px] font-semibold leading-[15px] text-white"
                          style={{ background: up ? IOS.green : IOS.red }}
                        >
                          {up ? "+" : ""}
                          {row.change.toFixed(2)}%
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* closing card, revealed when the content reaches the bottom */}
              <div className="mt-3 rounded-[13px] p-3 text-center" style={{ background: IOS.grouped }}>
                <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#4c8dff] to-[#8b7cff] text-[9px] font-semibold text-white">
                  AD
                </span>
                <p className="mt-2 text-[11.5px] font-semibold leading-4 text-white">Building something on iOS?</p>
                <p className="mt-0.5 text-[9.5px] leading-[14px]" style={{ color: IOS.secondary }}>
                  Tell me what you're building.
                </p>
                <span className="mt-2.5 block rounded-full py-[6px] text-[10px] font-semibold text-white" style={{ background: IOS.blue }}>
                  Discuss your project
                </span>
              </div>
            </div>
            </div>

            {/* tab bar */}
            <div className="mt-2 shrink-0 border-t px-[5%] pb-[7.5%] pt-2" style={{ borderColor: IOS.separator, background: "rgba(22,22,24,0.94)" }}>
              <div className="grid grid-cols-4 text-center text-[8px] font-medium">
                {[
                  { icon: Home, label: "Home", active: true },
                  { icon: BarChart3, label: "Markets" },
                  { icon: PieChart, label: "Portfolio" },
                  { icon: User, label: "Account" },
                ].map(({ icon: Icon, label, active }) => (
                  <span key={label} className="flex flex-col items-center gap-0.5" style={{ color: active ? IOS.blue : IOS.secondary }}>
                    <Icon className="h-[14px] w-[14px]" strokeWidth={active ? 2.2 : 1.8} />
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <span className="absolute bottom-[1.3%] left-1/2 h-[4px] w-[35%] -translate-x-1/2 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneWatchlist;
