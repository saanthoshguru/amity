import { Fragment } from "react";
import {
  ArrowUpRight,
  Award,
  Building2,
  Check,
  ChevronRight,
  Hammer,
  Handshake,
  Ruler,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { AMITY_LOGO, SKC_LOGO, architectImage, stats } from "../data";
import { CountUp, Eyebrow, LogoBadge, Reveal, SectionTitle } from "./ui";

const partners = [
  {
    logo: SKC_LOGO,
    name: "SKC Homes",
    role: "We build trust",
    points: [
      "Reliable, on-time construction",
      "Transparent costs & timelines",
      "Quality checked at every stage",
    ],
  },
  {
    logo: AMITY_LOGO,
    name: "Amity Homes",
    role: "Thoughtful spaces, built to last",
    points: [
      "Considered architecture & design",
      "Warm, honest client guidance",
      "Refined interiors & finishing",
    ],
  },
];

const benefits = [
  { icon: Users, title: "One combined team", text: "Designers, engineers and site managers working side by side." },
  { icon: Award, title: "20+ years of experience", text: "Decades of shared craft behind every plan we draw." },
  { icon: ShieldCheck, title: "Accountable delivery", text: "70+ homes handed over with a promise kept each time." },
];

const services = [
  { icon: Building2, n: "01", title: "Custom homes", text: "Distinctive homes shaped around your routines, your site and the way you want to live.", featured: true },
  { icon: Hammer, n: "02", title: "Turnkey builds", text: "A streamlined end-to-end experience from planning and approvals to interiors and handover." },
  { icon: Sparkles, n: "03", title: "Renovations", text: "Give an existing space a new rhythm with thoughtful upgrades and lasting materials." },
];

/* ---------- PARTNERSHIP ---------- */
export function PartnershipSection() {
  return (
    <section id="partners" className="relative bg-gradient-to-b from-white to-cream py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-[min(1152px,calc(100%-40px))] sm:w-[min(1152px,calc(100%-64px))]">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <Eyebrow center>A stronger partnership</Eyebrow>
          <SectionTitle line1="Two names you trust" line2="Building as one team" />
          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-500 sm:text-[15px]">
            SKC Homes and Amity Homes have joined forces, pairing design vision
            with construction discipline so every home is delivered with
            clarity, quality and care.
          </p>
        </Reveal>

        <div className="grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-0">
          {partners.map((p, i) => (
            <Fragment key={p.name}>
              {i === 1 && (
                <div
                  className="flex items-center justify-center py-1 md:flex-col md:px-4 md:py-0"
                  aria-hidden="true"
                >
                  <span className="h-px w-16 bg-gradient-to-r from-transparent via-gold-500 to-transparent md:h-full md:w-px md:bg-gradient-to-b" />
                  <span className="mx-3 grid h-16 w-16 shrink-0 animate-pulse-ring place-items-center rounded-full bg-navy-900 text-gold-200 md:mx-0 md:my-3">
                    <Handshake size={26} strokeWidth={1.6} />
                  </span>
                  <span className="h-px w-16 bg-gradient-to-r from-transparent via-gold-500 to-transparent md:h-full md:w-px md:bg-gradient-to-b" />
                </div>
              )}
              <Reveal delay={i * 120} className="h-full">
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
            </Fragment>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-3 md:gap-6">
          {benefits.map((b, i) => (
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
  );
}

/* ---------- ABOUT ---------- */
export function AboutSection() {
  return (
    <section id="about" className="bg-cream pb-20 sm:pb-28 lg:pb-32">
      <div className="mx-auto grid w-[min(1152px,calc(100%-40px))] items-center gap-14 sm:w-[min(1152px,calc(100%-64px))] lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <Eyebrow>Why SKC &amp; Amity</Eyebrow>
          <SectionTitle line1="More than a builder" line2="A partner in your story" />
          <p className="mt-6 max-w-md text-sm leading-7 text-slate-500 sm:text-[15px]">
            A home is a deeply personal decision. That is why we bring together
            architecture, construction and care under one roof, so every detail
            has purpose and every milestone feels clear.
          </p>
          <a
            href="#process"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition hover:text-gold-600"
          >
            What makes us different
            <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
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
  );
}

/* ---------- SERVICES ---------- */
export function ServicesSection() {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-[min(1152px,calc(100%-40px))] sm:w-[min(1152px,calc(100%-64px))]">
        <Reveal className="mb-12 flex flex-col gap-5 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <SectionTitle line1="From first sketch" line2="to final key" />
          </div>
          <p className="max-w-xs text-sm leading-7 text-slate-500">
            One dedicated team, every stage covered. We make the building
            journey feel as good as the finished home.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <article
                className={`group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-3xl border p-8 transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  s.featured
                    ? "border-navy-900 bg-gradient-to-br from-navy-900 to-navy-800 text-white hover:shadow-navy-900/30"
                    : "border-line bg-cream/60 text-navy-900 hover:border-gold-500/40 hover:bg-white hover:shadow-navy-900/10"
                }`}
              >
                <span className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold-500/10 transition-transform duration-500 group-hover:scale-150" />
                <span className={`absolute right-7 top-8 text-xs font-bold tracking-widest ${s.featured ? "text-white/40" : "text-slate-300"}`}>
                  {s.n}
                </span>
                <span className={`mb-8 grid h-14 w-14 place-items-center rounded-2xl ${s.featured ? "bg-white/10 text-gold-200" : "bg-navy-900 text-gold-200"}`}>
                  <s.icon size={25} strokeWidth={1.6} />
                </span>
                <h3 className="font-serif text-3xl font-medium">{s.title}</h3>
                <p className={`mt-4 max-w-[260px] text-sm leading-7 ${s.featured ? "text-white/70" : "text-slate-500"}`}>
                  {s.text}
                </p>
                <a
                  href="#contact"
                  aria-label={`Learn about ${s.title}`}
                  className={`mt-auto grid h-11 w-11 self-end place-items-center rounded-full border transition group-hover:rotate-45 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-white ${
                    s.featured ? "border-white/25 text-white" : "border-line text-navy-900"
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
  );
}

/* ---------- STATS ---------- */
export function StatsSection() {
  return (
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
                <p className="font-serif text-5xl font-medium leading-none tracking-tight text-gold-500 sm:text-6xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}