import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Award,
  Building2,
  Check,
  ChevronRight,
  Hammer,
  Handshake,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Ruler,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react';

const heroImage =
  'https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600';
const architectImage =
  'https://images.pexels.com/photos/7937367/pexels-photo-7937367.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const interiorImage =
  'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const AMITY_LOGO = '/image.png';
const SKC_LOGO = '/skc.jpeg';
const image_1 = "/1st image.png"
const image_2 = "/2nd image.png"
const image_3 = "/3rd image.png"
const image_4 = "/4th image.png"

const navItems = [
  { label: 'Partnership', href: '#partners' },
  { label: 'Our work', href: '#work' },
  { label: 'How it works', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const projects = [
  {
    name: 'The Willow Residence',
    location: 'Guduvenchery, Chennai',
    type: 'Custom Residence',
    by: 'SKC Homes',
    image: image_1,
  },
  {
    name: 'Aster Courtyard House',
    location: 'Guduvenchery, Chennai',
    type: 'Turnkey Build',
    by: 'Amity Homes',
    image: image_2,
  },
  {
    name: 'The Grove Villa',
    location: 'Guduvenchery, Chennai',
    type: 'Modern Villa',
    by: 'SKC & Amity',
    image: image_3,
  },
  {
    name: 'The Signature Home',
    location: 'Perumattunallur, Chennai',
    type: 'Luxury Residence',
    by: 'SKC & Amity',
    image: image_4,
  },
];

const stats = [
  { value: 70, suffix: '+', label: 'Homes handed over' },
  { value: 200, suffix: '+', label: 'Happy clients' },
  { value: 20, suffix: '+', label: 'Years crafting spaces' },
];

const marqueeItems = ['Custom homes', 'Turnkey builds', 'Renovations', 'Villas', 'Interiors', 'Approvals', 'Handover'];

/* ---------- helpers ---------- */

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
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

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 motion-reduce:opacity-100 motion-reduce:translate-y-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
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

function Eyebrow({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] ${
        light ? 'text-gold-200' : 'text-gold-600'
      } ${center ? 'justify-center' : ''}`}
    >
      <span className="h-px w-8 bg-current" />
      {children}
      {center && <span className="h-px w-8 bg-current" />}
    </p>
  );
}

function LogoBadge({ src, name, size = 'md' }: { src: string; name: string; size?: 'md' | 'lg' }) {
  const [failed, setFailed] = useState(false);
  const box = size === 'lg' ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-10 w-10 sm:h-12 sm:w-12';
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-navy-900/10 ${box}`}>
      {failed ? (
        <span className="px-1 text-center font-serif text-[10px] font-semibold leading-tight text-navy-900">{name}</span>
      ) : (
        <img src={src} alt={name} onError={() => setFailed(true)} className="h-full w-full object-contain mix-blend-multiply" />
      )}
    </span>
  );
}

function LogoPair({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`flex items-center gap-2 rounded-full p-1.5 pr-3 sm:gap-3 sm:pr-4 ${
        dark ? 'bg-navy-900/5' : 'bg-white shadow-lg shadow-navy-950/10'
      }`}
    >
      <LogoBadge src={SKC_LOGO} name="SKC Homes" />
      <span className="h-7 w-px bg-navy-900/15" />
      <LogoBadge src={AMITY_LOGO} name="Amity Homes" />
    </span>
  );
}

/* ---------- app ---------- */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedProject, setSelectedProject] = useState<
  (typeof projects)[number] | null
>(null);

useEffect(() => {
  if (!selectedProject) return;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setSelectedProject(null);
    }
  };

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, [selectedProject]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);
  };
  const closeMenu = (): void => setMenuOpen(false);

  const headerSolid = scrolled || menuOpen;

  return (
    <div className="overflow-x-hidden bg-cream font-sans text-ink antialiased scroll-smooth">
      {/* HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          headerSolid ? 'bg-white/95 shadow-lg shadow-navy-950/10 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] w-[min(1280px,calc(100%-32px))] items-center justify-between sm:h-20 sm:w-[min(1280px,calc(100%-64px))]">
          <a href="#top" aria-label="SKC Homes and Amity Homes">
            <LogoPair dark={headerSolid} />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group relative text-[13px] font-medium transition-colors hover:text-gold-500 ${
                  headerSolid ? 'text-slate-600' : 'text-white/90'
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
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className={`grid h-11 w-11 place-items-center rounded-full transition lg:hidden ${
              headerSolid ? 'bg-navy-900 text-white' : 'bg-white/15 text-white backdrop-blur'
            }`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* mobile menu */}
        <div
          className={`overflow-hidden bg-white transition-all duration-300 lg:hidden ${
            menuOpen ? 'max-h-[480px] border-t border-line' : 'max-h-0'
          }`}
        >
          <nav className="mx-auto flex w-[min(100%-32px,640px)] flex-col py-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-line py-4 text-base font-medium text-navy-900"
              >
                {item.label} <ChevronRight size={18} className="text-gold-500" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="my-4 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-4 text-sm font-bold text-white"
            >
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-900 text-white">
          <img
            src={heroImage}
            alt="Contemporary home at dusk"
            className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/60 to-navy-950/95 lg:bg-gradient-to-r lg:from-navy-950/95 lg:via-navy-950/70 lg:to-navy-950/10" />
          <div className="pointer-events-none absolute -bottom-52 -left-40 h-[520px] w-[520px] rounded-full bg-gold-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 top-24 hidden h-72 w-72 animate-float rounded-full bg-navy-700/50 blur-3xl lg:block" />

          <div className="relative z-10 mx-auto w-[min(1200px,calc(100%-40px))] pb-16 pt-32 sm:w-[min(1200px,calc(100%-64px))] sm:pt-36 lg:pb-24">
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
                Together we bring over 20 years of craft, honest advice and a process you can trust designing and building
                considered homes for modern families.
              </p>
              <div className="mt-9 flex animate-fade-up flex-col gap-4 [animation-delay:450ms] sm:flex-row sm:items-center sm:gap-7">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-gold-600/30 transition hover:-translate-y-1 hover:bg-gold-600"
                >
                  Build with us <ArrowUpRight size={18} />
                </a>
                <a href="#work" className="group inline-flex items-center justify-center gap-2 text-sm font-bold text-white transition hover:text-gold-200">
                  See our work <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* hero stats */}
            <div className="mt-14 grid animate-fade-up grid-cols-3 overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md [animation-delay:600ms] sm:mt-16 lg:max-w-2xl">
              {stats.map((s, i) => (
                <div key={s.label} className={`px-3 py-5 text-center sm:px-6 sm:py-6 sm:text-left ${i > 0 ? 'border-l border-white/15' : ''}`}>
                  <p className="font-serif text-3xl font-medium text-gold-200 sm:text-4xl">
                    {s.value}
                    {s.suffix}
                  </p>
                  <p className="mt-1 text-[9px] font-semibold uppercase leading-snug tracking-[0.14em] text-white/70 sm:text-[10px]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <section className="overflow-hidden bg-navy-950 py-5" aria-label="What we build">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="flex items-center gap-12 font-serif text-lg italic text-white/60 sm:text-xl">
                {item}
                <Sparkles size={14} className="text-gold-500" />
              </span>
            ))}
          </div>
        </section>

        {/* PARTNERSHIP */}
        <section id="partners" className="relative bg-gradient-to-b from-white to-cream py-20 sm:py-28 lg:py-32">
          <div className="mx-auto w-[min(1152px,calc(100%-40px))] sm:w-[min(1152px,calc(100%-64px))]">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
              <Eyebrow center>A stronger partnership</Eyebrow>
              <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">
                Two names you trust
                <br />
                <em className="font-medium text-gold-500">Building as one team</em>
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-500 sm:text-[15px]">
                SKC Homes and Amity Homes have joined forces pairing design vision with construction discipline so every home is
                delivered with clarity, quality and care.
              </p>
            </Reveal>

            <div className="grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-0">
              {[
                {
                  logo: SKC_LOGO,
                  name: 'SKC Homes',
                  role: 'We build trust',
                  points: ['Reliable, on-time construction', 'Transparent costs & timelines', 'Quality checked at every stage'],
                },
                {
                  logo: AMITY_LOGO,
                  name: 'Amity Homes',
                  role: 'Thoughtful spaces, built to last',
                  points: ['Considered architecture & design', 'Warm, honest client guidance', 'Refined interiors & finishing'],
                },
              ].map((p, i) => (
                <>
                  {i === 1 && (
                    <div key="link" className="flex items-center justify-center py-1 md:flex-col md:px-4 md:py-0" aria-hidden="true">
                      <span className="h-px w-16 bg-gradient-to-r from-transparent via-gold-500 to-transparent md:h-full md:w-px md:bg-gradient-to-b" />
                      <span className="mx-3 grid h-16 w-16 shrink-0 animate-pulse-ring place-items-center rounded-full bg-navy-900 text-gold-200 md:mx-0 md:my-3">
                        <Handshake size={26} strokeWidth={1.6} />
                      </span>
                      <span className="h-px w-16 bg-gradient-to-r from-transparent via-gold-500 to-transparent md:h-full md:w-px md:bg-gradient-to-b" />
                    </div>
                  )}
                  <Reveal key={p.name} delay={i * 120} className="h-full">
                    <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white p-8 text-center shadow-xl shadow-navy-900/5 transition duration-300 hover:-translate-y-2 hover:border-gold-500/40 hover:shadow-2xl hover:shadow-navy-900/15 sm:p-10">
                      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-navy-900 to-gold-500 transition-transform duration-500 group-hover:scale-x-100" />
                      <div className="mb-6 flex justify-center">
                        <LogoBadge src={p.logo} name={p.name} size="lg" />
                      </div>
                      <h3 className="font-serif text-3xl font-medium text-navy-900">{p.name}</h3>
                      <p className="mb-7 mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-600">{p.role}</p>
                      <ul className="flex flex-col gap-3.5 border-t border-line pt-6 text-left">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-3 text-sm leading-6 text-slate-500">
                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-600">
                              <Check size={12} strokeWidth={3} />
                            </span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-3 md:gap-6">
              {[
                { icon: Users, title: 'One combined team', text: 'Designers, engineers and site managers working side by side.' },
                { icon: Award, title: '20+ years of experience', text: 'Decades of shared craft behind every plan we draw.' },
                { icon: ShieldCheck, title: 'Accountable delivery', text: '70+ homes handed over with a promise kept each time.' },
              ].map((b, i) => (
                <Reveal key={b.title} delay={i * 100}>
                  <div className="flex h-full gap-4 rounded-2xl border border-line bg-white/80 p-6 transition hover:border-gold-500/40 hover:bg-white">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-200">
                      <b.icon size={22} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h4 className="text-[15px] font-bold text-navy-900">{b.title}</h4>
                      <p className="mt-1.5 text-[13px] leading-6 text-slate-500">{b.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-cream pb-20 sm:pb-28 lg:pb-32">
          <div className="mx-auto grid w-[min(1152px,calc(100%-40px))] items-center gap-14 sm:w-[min(1152px,calc(100%-64px))] lg:grid-cols-2 lg:gap-24">
            <Reveal>
              <Eyebrow>Why SKC &amp; Amity</Eyebrow>
              <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">
                More than a builder
                <br />
                <em className="font-medium text-gold-500">A partner in your story</em>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-slate-500 sm:text-[15px]">
                A home is a deeply personal decision. That is why we bring together architecture, construction and care under one
                roof so every detail has purpose and every milestone feels clear.
              </p>
              <a href="#process" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition hover:text-gold-600">
                What makes us different <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>

            <Reveal delay={150}>
              <div className="relative pb-10 pl-6 sm:pl-12">
                <div className="group relative h-[340px] overflow-hidden rounded-3xl sm:h-[460px]">
                  <img
                    src={architectImage}
                    alt="Team reviewing plans on site"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-4 rounded-2xl border border-white/50" />
                  <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-[11px] font-bold text-navy-900">
                    <Ruler size={15} className="text-gold-600" /> Built with intention
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 flex items-center gap-4 rounded-2xl bg-gold-500 px-6 py-5 text-white shadow-2xl shadow-gold-600/40">
                  <span className="font-serif text-4xl leading-none sm:text-5xl">20+</span>
                  <span className="text-[10px] font-semibold uppercase leading-snug tracking-[0.1em]">
                    years of turning
                    <br />
                    ideas into addresses
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-white py-20 sm:py-28 lg:py-32">
          <div className="mx-auto w-[min(1152px,calc(100%-40px))] sm:w-[min(1152px,calc(100%-64px))]">
            <Reveal className="mb-12 flex flex-col gap-5 sm:mb-16 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow>What we do</Eyebrow>
                <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">
                  From first sketch
                  <br />
                  <em className="font-medium text-gold-500">to final key</em>
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-7 text-slate-500">
                One dedicated team every stage covered. We make the building journey feel as good as the finished home.
              </p>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                { icon: Building2, n: '01', title: 'Custom homes', text: 'Distinctive homes shaped around your routines, your site and the way you want to live.', featured: true },
                { icon: Hammer, n: '02', title: 'Turnkey builds', text: 'A streamlined end-to-end experience from planning and approvals to interiors and handover.' },
                { icon: Sparkles, n: '03', title: 'Renovations', text: 'Give an existing space a new rhythm with thoughtful upgrades and lasting materials.' },
              ].map((s, i) => (
                <Reveal key={s.title} delay={i * 120}>
                  <article
                    className={`group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-3xl border p-8 transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                      s.featured
                        ? 'border-navy-900 bg-gradient-to-br from-navy-900 to-navy-800 text-white hover:shadow-navy-900/30'
                        : 'border-line bg-cream/60 text-navy-900 hover:border-gold-500/40 hover:bg-white hover:shadow-navy-900/10'
                    }`}
                  >
                    <span className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold-500/10 transition-transform duration-500 group-hover:scale-150" />
                    <span className={`absolute right-7 top-8 text-xs font-bold tracking-widest ${s.featured ? 'text-white/40' : 'text-slate-300'}`}>{s.n}</span>
                    <span className={`mb-8 grid h-14 w-14 place-items-center rounded-2xl ${s.featured ? 'bg-white/10 text-gold-200' : 'bg-navy-900 text-gold-200'}`}>
                      <s.icon size={25} strokeWidth={1.6} />
                    </span>
                    <h3 className="font-serif text-3xl font-medium">{s.title}</h3>
                    <p className={`mt-4 max-w-[260px] text-sm leading-7 ${s.featured ? 'text-white/70' : 'text-slate-500'}`}>{s.text}</p>
                    <a
                      href="#contact"
                      aria-label={`Learn about ${s.title}`}
                      className={`mt-auto grid h-11 w-11 self-end place-items-center rounded-full border transition group-hover:rotate-45 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-white ${
                        s.featured ? 'border-white/25 text-white' : 'border-line text-navy-900'
                      }`}
                    >
                      <ArrowUpRight size={19} />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
          <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-navy-700/60 blur-3xl" />
          <div className="relative mx-auto grid w-[min(1152px,calc(100%-40px))] items-center gap-12 sm:w-[min(1152px,calc(100%-64px))] lg:grid-cols-[1.2fr_2fr] lg:gap-16">
            <Reveal>
              <Eyebrow light>The SKC &amp; Amity difference</Eyebrow>
              <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
                Two teams
                <br />
                <em className="font-medium text-gold-500">One big standard</em>
              </h2>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 120}>
                  <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur transition hover:border-gold-500/50 hover:bg-white/10 sm:p-7">
                    <p className="font-serif text-6xl font-medium leading-none tracking-tight text-gold-500">
                      <CountUp to={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
    
{/* WORK */}
<section id="work" className="bg-cream py-20 sm:py-28 lg:py-32">
  <div className="mx-auto w-[min(1152px,calc(100%-40px))] sm:w-[min(1152px,calc(100%-64px))]">

    <Reveal className="mb-12 flex flex-col gap-5 sm:mb-16 md:flex-row md:items-end md:justify-between">
      <div>
        <Eyebrow>Selected work</Eyebrow>

        <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">
          Spaces with a sense
          <br />
          <em className="font-medium text-gold-500">
            of belonging
          </em>
        </h2>
      </div>

      <p className="max-w-xs text-sm leading-7 text-slate-500">
        Explore our thoughtfully designed homes, crafted with
        quality, creativity and attention to every detail.
      </p>
    </Reveal>

    {/* PROJECT GRID */}
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">

      {projects.map((p, i) => (
        <Reveal key={p.name} delay={i * 100}>
          <button
            type="button"
            onClick={() => setSelectedProject(p)}
            aria-label={`View ${p.name}`}
            className="group relative block h-[320px] w-full overflow-hidden rounded-3xl bg-navy-900 text-left shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl sm:h-[380px] lg:h-[430px]"
          >
            {/* IMAGE */}
            <img
              src={p.image}
              alt={p.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/20 to-transparent" />

            {/* BUILDER LABEL */}
            <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-navy-900">
              {p.by}
            </span>

            {/* VIEW ICON */}
            <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:border-gold-500 group-hover:bg-gold-500">
              <ArrowUpRight size={21} />
            </span>

            {/* PROJECT DETAILS */}
            <div className="absolute inset-x-6 bottom-6 text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-200">
                {p.type}
              </span>

              <h3 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
                {p.name}
              </h3>

              <p className="mt-2 flex items-center gap-2 text-xs text-white/75">
                <MapPin size={14} />
                {p.location}
              </p>

              <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-gold-200 transition-all group-hover:gap-4">
                Explore project
                <ArrowUpRight size={15} />
              </span>
            </div>
          </button>
        </Reveal>
      ))}

    </div>

    {/* PROJECT IMAGE MODAL */}
    {selectedProject && (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-md"
        onClick={() => setSelectedProject(null)}
        role="presentation"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
          className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            aria-label="Close project preview"
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-navy-950/80 text-white transition hover:rotate-90 hover:bg-gold-500"
          >
            <X size={22} />
          </button>

          {/* LARGE IMAGE */}
          <img
            src={selectedProject.image}
            alt={selectedProject.name}
            className="h-[300px] w-full object-cover sm:h-[480px]"
          />

          {/* DETAILS */}
          <div className="p-6 sm:p-8">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600">
              {selectedProject.by}
            </span>

            <h3 className="mt-2 font-serif text-3xl font-medium text-navy-900 sm:text-4xl">
              {selectedProject.name}
            </h3>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <MapPin size={16} className="text-gold-600" />
                {selectedProject.location}
              </span>

              <span className="rounded-full bg-cream px-4 py-2 text-xs font-semibold text-navy-900">
                {selectedProject.type}
              </span>
            </div>

            <a
              href="#contact"
              onClick={() => setSelectedProject(null)}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-gold-600"
            >
              Discuss your project
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    )}

  </div>
</section>


        {/* PROCESS */}
        <section id="process" className="bg-white py-20 sm:py-28 lg:py-32">
          <div className="mx-auto grid w-[min(1152px,calc(100%-40px))] items-center gap-14 sm:w-[min(1152px,calc(100%-64px))] lg:grid-cols-2 lg:gap-24">
            <Reveal>
              <Eyebrow>A calmer way to build</Eyebrow>
              <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">
                Good homes start
                <br />
                <em className="font-medium text-gold-500">with good listening</em>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-slate-500 sm:text-[15px]">
                No confusing jargon. No disappearing acts. Just a clear, collaborative process that keeps you involved without
                putting the weight of building on your shoulders.
              </p>
              <div className="mt-10 flex flex-col gap-4">
                {[
                  { n: '01', t: 'Listen & discover', d: 'We understand your vision, budget, site and the life you want your home to hold.' },
                  { n: '02', t: 'Shape & design', d: 'Our team turns the conversation into a considered plan with transparent next steps.' },
                  { n: '03', t: 'Build & hand over', d: 'We manage the details, keep you informed and deliver a home ready for your first day in it.' },
                ].map((s) => (
                  <div
                    key={s.n}
                    className="group flex gap-5 rounded-2xl border border-line bg-cream/50 p-5 transition hover:translate-x-1 hover:border-gold-500/40 hover:bg-white hover:shadow-lg hover:shadow-navy-900/5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-900 text-xs font-bold text-gold-200 transition group-hover:bg-gold-500 group-hover:text-white">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-navy-900">{s.t}</h3>
                      <p className="mt-1.5 text-[13px] leading-6 text-slate-500">{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="relative pb-14">
                <img src={interiorImage} alt="Light-filled modern living room" loading="lazy" className="h-[380px] w-full rounded-3xl object-cover sm:h-[540px]" />
                <div className="absolute bottom-0 right-0 w-[78%] max-w-[260px] rounded-2xl bg-gold-500 p-6 text-white shadow-2xl shadow-gold-600/40 sm:-right-6">
                  <span className="block font-serif text-5xl leading-[0.6]">“</span>
                  <p className="mt-3 font-serif text-lg italic leading-snug">We don't just build houses We build the feeling of coming home</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28 lg:py-32">
          <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-gold-500/15 blur-3xl" />
          <div className="relative mx-auto grid w-[min(1152px,calc(100%-40px))] items-start gap-12 sm:w-[min(1152px,calc(100%-64px))] lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <Eyebrow light>Your next chapter</Eyebrow>
              <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Let’s talk about
                <br />
                <em className="font-medium text-gold-500">your home</em>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-white/65 sm:text-[15px]">
                Tell us a little about what you are imagining. SKC Homes &amp; Amity Homes will come back to you within one working day.
              </p>
              <div className="mt-10 flex flex-col gap-4">
                <a href="tel:+919876543210" className="group flex items-center gap-4 text-sm text-white/90 transition hover:text-gold-200">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-gold-500 transition group-hover:bg-gold-500 group-hover:text-white">
                    <Phone size={17} />
                  </span>
                  +91 98765 43210
                </a>
                <a href="mailto:hello@amityhomes.in" className="group flex items-center gap-4 break-all text-sm text-white/90 transition hover:text-gold-200">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-gold-500 transition group-hover:bg-gold-500 group-hover:text-white">
                    <Mail size={17} />
                  </span>
                  hello@amityhomes.in
                </a>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-black/40 sm:p-10">
                {submitted ? (
                  <div className="flex min-h-[360px] flex-col items-start justify-center">
                    <span className="mb-7 grid h-14 w-14 place-items-center rounded-full bg-gold-500 text-white">
                      <Check size={26} />
                    </span>
                    <Eyebrow>Message received</Eyebrow>
                    <h3 className="font-serif text-3xl font-medium text-navy-900 sm:text-4xl">We’ll be in touch soon.</h3>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
                      Thank you for reaching out to SKC Homes &amp; Amity Homes. Our team will call you within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition hover:text-gold-600"
                    >
                      Send another message <ArrowUpRight size={17} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="flex flex-col gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Your name</span>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="e.g. Priya Sharma"
                          className="rounded-xl border border-line bg-cream/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/15"
                        />
                      </label>
                      <label className="flex flex-col gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Phone number</span>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="+91"
                          className="rounded-xl border border-line bg-cream/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/15"
                        />
                      </label>
                    </div>
                    <label className="flex flex-col gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Email address</span>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@example.com"
                        className="rounded-xl border border-line bg-cream/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/15"
                      />
                    </label>
                    <label className="flex flex-col gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Tell us about your project</span>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder="A new home, renovation, or just an idea..."
                        className="resize-y rounded-xl border border-line bg-cream/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/15"
                      />
                    </label>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-gold-600/30 transition hover:-translate-y-0.5 hover:bg-gold-600 sm:self-start"
                    >
                      Start the conversation <Send size={17} />
                    </button>
                    <p className="flex items-center gap-2 text-[11px] text-slate-400">
                      <ShieldCheck size={14} className="text-gold-600" /> Your details are private and never shared.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white">
        <div className="mx-auto flex w-[min(1152px,calc(100%-40px))] flex-col items-start gap-6 py-10 sm:w-[min(1152px,calc(100%-64px))] md:flex-row md:items-center md:gap-10">
          <a href="#top" aria-label="SKC Homes and Amity Homes">
            <LogoPair dark />
          </a>
          <p className="font-serif text-base leading-snug text-slate-500 sm:text-lg">
            Thoughtful homes for
            <br />
            the way you live.
          </p>
          <div className="flex gap-3 md:ml-auto">
            {[
              { icon: Instagram, label: 'Instagram' },
              { icon: Linkedin, label: 'LinkedIn' },
            ].map((s) => (
              <a
                key={s.label}
                href="#contact"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-navy-900 transition hover:-translate-y-1 hover:border-gold-500 hover:bg-gold-500 hover:text-white"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto flex w-[min(1152px,calc(100%-40px))] flex-col gap-1 py-5 text-[11px] text-slate-400 sm:w-[min(1152px,calc(100%-64px))] sm:flex-row sm:justify-between">
            <span>© {new Date().getFullYear()} SKC Homes &amp; Amity Homes. All rights reserved.</span>
            <span className="flex items-center gap-1.5">
              <Star size={11} className="text-gold-500" fill="currentColor" /> Built with care in Chennai
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;