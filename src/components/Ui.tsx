import { useEffect, useRef, useState, type ReactNode } from "react";
import { SKC_LOGO, AMITY_LOGO } from "../data";

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1600, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

export function Eyebrow({
  children,
  light = false,
  center = false,
}: {
  children: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] ${
        light ? "text-gold-200" : "text-gold-600"
      } ${center ? "justify-center" : ""}`}
    >
      <span className="h-px w-8 bg-current" />
      {children}
      {center && <span className="h-px w-8 bg-current" />}
    </p>
  );
}

export function SectionTitle({
  line1,
  line2,
  light = false,
}: {
  line1: string;
  line2: string;
  light?: boolean;
}) {
  return (
    <h2
      className={`font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem] ${
        light ? "text-white" : "text-navy-900"
      }`}
    >
      {line1}
      <br />
      <em className="font-medium text-gold-500">{line2}</em>
    </h2>
  );
}

export function LogoBadge({
  src,
  name,
  size = "md",
}: {
  src: string;
  name: string;
  size?: "md" | "lg";
}) {
  const [failed, setFailed] = useState(false);
  const box =
    size === "lg" ? "h-24 w-24 sm:h-28 sm:w-28" : "h-10 w-10 sm:h-12 sm:w-12";
  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-navy-900/10 ${box}`}
    >
      {failed ? (
        <span className="px-1 text-center font-serif text-[10px] font-semibold leading-tight text-navy-900">
          {name}
        </span>
      ) : (
        <img
          src={src}
          alt={name}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain mix-blend-multiply"
        />
      )}
    </span>
  );
}

export function LogoPair({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`flex items-center gap-2 rounded-full p-1.5 pr-3 sm:gap-3 sm:pr-4 ${
        dark ? "bg-navy-900/5" : "bg-white shadow-lg shadow-navy-950/10"
      }`}
    >
      <LogoBadge src={SKC_LOGO} name="SKC Homes" />
      <span className="h-7 w-px bg-navy-900/15" />
      <LogoBadge src={AMITY_LOGO} name="Amity Homes" />
    </span>
  );
}