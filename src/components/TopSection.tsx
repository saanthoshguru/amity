import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Handshake,
  MapPin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { heroImage, marqueeItems, navItems, projects, stats } from "../data";
import { LogoPair } from "./ui";

/* ---------- HEADER (nav + scroll progress + back-to-top) ---------- */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 24);
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;
  const close = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid
            ? "bg-white/95 shadow-lg shadow-navy-950/10 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        {/* scroll progress */}
        <span
          aria-hidden="true"
          style={{ transform: `scaleX(${progress})` }}
          className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-gold-500 to-gold-200"
        />

        <div className="mx-auto flex h-[72px] w-[min(1280px,calc(100%-32px))] items-center justify-between sm:h-20 sm:w-[min(1280px,calc(100%-64px))]">
          <a href="#top" aria-label="SKC Homes and Amity Homes">
            <LogoPair dark={solid} />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group relative text-[13px] font-medium transition-colors hover:text-gold-500 ${
                  solid ? "text-slate-600" : "text-white/90"
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-xs font-bold tracking-wide text-white shadow-lg shadow-gold-600/30 transition hover:-translate-y-0.5 hover:bg-gold-600"
            >
              Start a conversation <ArrowUpRight size={15} strokeWidth={2.4} />
            </a>
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className={`grid h-11 w-11 place-items-center rounded-full transition lg:hidden ${
              solid ? "bg-navy-900 text-white" : "bg-white/15 text-white backdrop-blur"
            }`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* mobile menu */}
        <div
          className={`overflow-hidden bg-white transition-all duration-300 lg:hidden ${
            menuOpen ? "max-h-[480px] border-t border-line" : "max-h-0"
          }`}
        >
          <nav className="mx-auto flex w-[min(100%-32px,640px)] flex-col py-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="flex items-center justify-between border-b border-line py-4 text-base font-medium text-navy-900"
              >
                {item.label} <ChevronRight size={18} className="text-gold-500" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={close}
              className="my-4 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-4 text-sm font-bold text-white"
            >
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      {/* back to top */}
      <a
        href="#top"
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-200 shadow-xl shadow-navy-950/30 transition duration-300 hover:bg-gold-500 hover:text-white ${
          scrolled ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={20} />
      </a>
    </>
  );
}

/* ---------- HERO ---------- */
export function Hero() {
  const featured = projects[3];
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-900 text-white">
      <img
        src={heroImage}
        alt="Contemporary home at dusk"
        className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/60 to-navy-950/95 lg:bg-gradient-to-r lg:from-navy-950/95 lg:via-navy-950/70 lg:to-navy-950/10" />
      <div className="pointer-events-none absolute -bottom-52 -left-40 h-[520px] w-[520px] rounded-full bg-gold-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-24 hidden h-72 w-72 animate-float rounded-full bg-navy-700/50 blur-3xl lg:block" />

      <div className="relative z-10 mx-auto grid w-[min(1200px,calc(100%-40px))] items-end gap-12 pb-16 pt-32 sm:w-[min(1200px,calc(100%-64px))] sm:pt-36 lg:grid-cols-[1.4fr_1fr] lg:pb-24">
        <div>
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-200 backdrop-blur">
              <Handshake size={14} /> SKC Homes &amp; Amity Homes
            </span>
            <h1 className="animate-fade-up font-serif text-[clamp(2.6rem,8.5vw,5.75rem)] font-medium leading-[1.04] tracking-tight [animation-delay:150ms]">
              Two trusted builders
              <br />
              <em className="font-medium text-gold-500">One promise</em>
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-[15px] leading-relaxed text-white/80 [animation-delay:300ms] sm:text-lg">
              Together we bring over 20 years of craft, honest advice and a
              process you can trust, designing and building considered homes for
              modern families.
            </p>
            <div className="mt-9 flex animate-fade-up flex-col gap-4 [animation-delay:450ms] sm:flex-row sm:items-center sm:gap-7">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-gold-600/30 transition hover:-translate-y-1 hover:bg-gold-600"
              >
                Build with us <ArrowUpRight size={18} />
              </a>
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 text-sm font-bold text-white transition hover:text-gold-200"
              >
                See our work
                <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* hero stats */}
          <div className="mt-14 grid animate-fade-up grid-cols-3 overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md [animation-delay:600ms] sm:mt-16 lg:max-w-2xl">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`px-3 py-5 text-center sm:px-6 sm:py-6 sm:text-left ${i > 0 ? "border-l border-white/15" : ""}`}
              >
                <p className="font-serif text-3xl font-medium text-gold-200 sm:text-4xl">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-1 text-[9px] font-semibold uppercase leading-snug tracking-[0.14em] text-white/70 sm:text-[10px]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* featured project glass card (desktop only) */}
        <a
          href="#work"
          aria-label={`See ${featured.name}`}
          className="group hidden animate-float rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl shadow-black/40 backdrop-blur-md transition hover:border-gold-500/60 lg:block"
        >
          <div className="relative h-72 overflow-hidden rounded-2xl">
            <img
              src={featured.image}
              alt={featured.name}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute left-3 top-3 rounded-full bg-gold-500 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
              Latest handover
            </span>
          </div>
          <div className="px-2 pb-2 pt-4">
            <h3 className="font-serif text-2xl font-medium">{featured.name}</h3>
            <p className="mt-1.5 flex items-center gap-2 text-xs text-white/70">
              <MapPin size={14} className="text-gold-200" /> {featured.location}
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}

/* ---------- MARQUEE ---------- */
export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <section className="overflow-hidden bg-navy-950 py-5" aria-label="What we build">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-serif text-lg italic text-white/60 sm:text-xl"
          >
            {item}
            <Sparkles size={14} className="text-gold-500" />
          </span>
        ))}
      </div>
    </section>
  );
}