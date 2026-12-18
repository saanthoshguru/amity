import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Loader2,
  AlertCircle,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import {
  interiorImage,
  interests,
  navItems,
  projectFilters,
  projects,
} from "../Data";
import { Eyebrow, LogoPair, Reveal, SectionTitle } from "./Ui";

/* ---------- WORK (filter + gallery modal) ---------- */
export function WorkSection() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const [active, setActive] = useState<number | null>(null);

  const list = useMemo(
    () =>
      filter === "All" ? projects : projects.filter((p) => p.by === filter),
    [filter],
  );
  const current = active !== null ? list[active] : null;

  const step = (dir: 1 | -1) =>
    setActive((i) => (i === null ? i : (i + dir + list.length) % list.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, list.length]);

  return (
    <section id="work" className="bg-cream py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-[min(1152px,calc(100%-40px))] sm:w-[min(1152px,calc(100%-64px))]">
        <Reveal className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <SectionTitle line1="Spaces with a sense" line2="of belonging" />
          </div>
          <p className="max-w-xs text-sm leading-7 text-slate-500">
            Explore our thoughtfully designed homes, crafted with quality,
            creativity and attention to every detail.
          </p>
        </Reveal>

        {/* filter chips */}
        <div
          className="-mx-1 mb-10 flex gap-2 overflow-x-auto px-1 pb-2 sm:mb-12 sm:flex-wrap"
          role="tablist"
          aria-label="Filter projects"
        >
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-bold transition ${
                filter === f
                  ? "border-navy-900 bg-navy-900 text-white shadow-lg shadow-navy-900/20"
                  : "border-line bg-white text-slate-600 hover:border-gold-500 hover:text-navy-900"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* project grid */}
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {list.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 100}
              className={filter === "All" && i % 2 === 1 ? "lg:mt-14" : ""}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View ${p.name}`}
                className="group relative block h-[340px] w-full overflow-hidden rounded-3xl bg-navy-900 text-left shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl sm:h-[380px] lg:h-[460px]"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/25 to-transparent" />

                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-navy-900">
                  {p.by}
                </span>
                <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:border-gold-500 group-hover:bg-gold-500">
                  <ArrowUpRight size={21} />
                </span>

                <div className="absolute inset-x-6 bottom-6 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-200">
                    {p.type}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
                    {p.name}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-xs text-white/75">
                    <MapPin size={14} /> {p.location}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-gold-200 transition-all group-hover:gap-4">
                    Explore project <ArrowUpRight size={15} />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* gallery modal */}
      {current && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/90 p-3 backdrop-blur-md sm:p-4"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={current.name}
            className="relative flex max-h-[94svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close project preview"
              className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-navy-950/80 text-white transition hover:rotate-90 hover:bg-gold-500 sm:right-4 sm:top-4"
            >
              <X size={22} />
            </button>

            <div className="relative shrink-0">
              <img
                key={current.image}
                src={current.image}
                alt={current.name}
                className="h-[260px] w-full animate-fade-up object-cover sm:h-[460px]"
              />
              {list.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous project"
                    className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lg transition hover:bg-gold-500 hover:text-white"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next project"
                    className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lg transition hover:bg-gold-500 hover:text-white"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
              <span className="absolute bottom-3 left-3 rounded-full bg-navy-950/75 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur">
                {(active ?? 0) + 1} / {list.length}
              </span>
            </div>

            <div className="overflow-y-auto p-5 sm:p-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600">
                {current.by}
              </span>
              <h3 className="mt-2 font-serif text-3xl font-medium text-navy-900 sm:text-4xl">
                {current.name}
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-gold-600" />{" "}
                  {current.location}
                </span>
                <span className="rounded-full bg-cream px-4 py-2 text-xs font-semibold text-navy-900">
                  {current.type}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href="#contact"
                  onClick={() => setActive(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-gold-600"
                >
                  Discuss your project <ArrowUpRight size={17} />
                </a>
                {list.length > 1 && (
                  <div className="flex gap-2" aria-label="Project thumbnails">
                    {list.map((p, i) => (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => setActive(i)}
                        aria-label={`Show ${p.name}`}
                        className={`h-12 w-16 overflow-hidden rounded-lg border-2 transition ${
                          i === active
                            ? "border-gold-500"
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={p.image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- PROCESS (connected timeline) ---------- */
const steps = [
  {
    n: "01",
    t: "Listen & discover",
    d: "We understand your vision, budget, site and the life you want your home to hold.",
  },
  {
    n: "02",
    t: "Shape & design",
    d: "Our team turns the conversation into a considered plan with transparent next steps.",
  },
  {
    n: "03",
    t: "Build & hand over",
    d: "We manage the details, keep you informed and deliver a home ready for your first day in it.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid w-[min(1152px,calc(100%-40px))] items-center gap-14 sm:w-[min(1152px,calc(100%-64px))] lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <Eyebrow>A calmer way to build</Eyebrow>
          <SectionTitle line1="Good homes start" line2="with good listening" />
          <p className="mt-6 max-w-md text-sm leading-7 text-slate-500 sm:text-[15px]">
            No confusing jargon. No disappearing acts. Just a clear,
            collaborative process that keeps you involved without putting the
            weight of building on your shoulders.
          </p>

          <ol className="relative mt-10 flex flex-col gap-5">
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-gradient-to-b from-gold-500 via-gold-500/40 to-transparent"
            />
            {steps.map((s) => (
              <li
                key={s.n}
                className="group relative flex gap-5 rounded-2xl border border-line bg-cream/50 p-5 transition hover:translate-x-1 hover:border-gold-500/40 hover:bg-white hover:shadow-lg hover:shadow-navy-900/5"
              >
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-900 text-xs font-bold text-gold-200 ring-4 ring-white transition group-hover:bg-gold-500 group-hover:text-white">
                  {s.n}
                </span>
                <div>
                  <h3 className="text-[15px] font-bold text-navy-900">{s.t}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-slate-500">
                    {s.d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative pb-14">
            <img
              src={interiorImage}
              alt="Light-filled modern living room"
              loading="lazy"
              className="h-[380px] w-full rounded-3xl object-cover sm:h-[540px]"
            />
            <div className="absolute bottom-0 right-0 w-[78%] max-w-[260px] rounded-2xl bg-gold-500 p-6 text-white shadow-2xl shadow-gold-600/40 sm:-right-6">
              <span className="block font-serif text-5xl leading-[0.6]">“</span>
              <p className="mt-3 font-serif text-lg italic leading-snug">
                We don’t just build houses. We build the feeling of coming home.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
const fieldClass =
  "rounded-xl border border-line bg-cream/50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/15";
const labelClass =
  "text-[10px] font-bold uppercase tracking-widest text-slate-500";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5001";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [interest, setInterest] = useState(interests[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          message: data.get("message"),
          planning: interest,
          website: data.get("website"),
        }),
      });

      const json = await res.json().catch(() => null);

      if (!res.ok || !json?.ok) {
        throw new Error(
          json?.error || "Something went wrong. Please try again.",
        );
      }

      form.reset();
      setInterest(interests[0]);
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Can't reach the server. Please check your connection or call us directly."
          : (err as Error).message,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-gold-500/15 blur-3xl" />
      <div className="relative mx-auto grid w-[min(1152px,calc(100%-40px))] items-start gap-12 sm:w-[min(1152px,calc(100%-64px))] lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <Eyebrow light>Your next chapter</Eyebrow>
          <SectionTitle light line1="Let’s talk about" line2="your home" />
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/65 sm:text-[15px]">
            Tell us a little about what you are imagining. SKC Homes &amp; Amity
            Homes will come back to you within one working day.
          </p>
          <div className="mt-10 flex flex-col gap-4">
            <a
              href="tel:+919876543210"
              className="group flex items-center gap-4 text-sm text-white/90 transition hover:text-gold-200"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-gold-500 transition group-hover:bg-gold-500 group-hover:text-white">
                <Phone size={17} />
              </span>
              +91 98765 43210
            </a>
            <a
              href="mailto:hello@amityhomes.in"
              className="group flex items-center gap-4 break-all text-sm text-white/90 transition hover:text-gold-200"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-gold-500 transition group-hover:bg-gold-500 group-hover:text-white">
                <Mail size={17} />
              </span>
              hello@amityhomes.in
            </a>
            <p className="flex items-center gap-4 text-sm text-white/90">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-gold-500">
                <MapPin size={17} />
              </span>
              Guduvenchery, Chennai
            </p>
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
                <h3 className="font-serif text-3xl font-medium text-navy-900 sm:text-4xl">
                  We’ll be in touch soon.
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
                  Thank you for reaching out to SKC Homes &amp; Amity Homes. Our
                  team will call you within one working day.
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
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
                noValidate={false}
              >
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                >
                  <label>
                    Website
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>
                <fieldset disabled={loading}>
                  <legend className={`${labelClass} mb-3`}>I’m planning</legend>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((o) => (
                      <label key={o} className="cursor-pointer">
                        <input
                          type="radio"
                          name="interest"
                          value={o}
                          checked={interest === o}
                          onChange={() => setInterest(o)}
                          className="peer sr-only"
                        />
                        <span className="inline-block rounded-full border border-line bg-cream/50 px-4 py-2 text-xs font-semibold text-slate-600 transition peer-checked:border-navy-900 peer-checked:bg-navy-900 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-gold-500/30">
                          {o}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className={labelClass}>Your name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Priya Sharma"
                      className={fieldClass}
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className={labelClass}>Phone number</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91"
                      className={fieldClass}
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-2">
                  <span className={labelClass}>Email address</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className={labelClass}>Tell us about your project</span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Plot size, location, timeline, or just an idea..."
                    className={`${fieldClass} resize-y`}
                  />
                </label>
                {error && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                  >
                    <AlertCircle size={15} className="mt-px shrink-0" /> {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-gold-600/30 transition hover:-translate-y-0.5 hover:bg-gold-600 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:self-start"
                >
                  {loading ? (
                    <>
                      Sending… <Loader2 size={17} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      Start the conversation <Send size={17} />
                    </>
                  )}
                </button>
                <p className="flex items-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck size={14} className="text-gold-600" /> Your
                  details are private and never shared.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
export function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex w-[min(1152px,calc(100%-40px))] flex-col items-start gap-6 py-10 sm:w-[min(1152px,calc(100%-64px))] lg:flex-row lg:items-center lg:gap-10">
        <a href="#top" aria-label="SKC Homes and Amity Homes">
          <LogoPair dark />
        </a>
        <p className="font-serif text-base leading-snug text-slate-500 sm:text-lg">
          Thoughtful homes for
          <br />
          the way you live.
        </p>
        <nav
          className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-slate-500 lg:ml-auto"
          aria-label="Footer navigation"
        >
          {navItems.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="transition hover:text-gold-600"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-3">
          {[
            { icon: Instagram, label: "Instagram" },
            { icon: Linkedin, label: "LinkedIn" },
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
          <span>
            © {new Date().getFullYear()} SKC Homes &amp; Amity Homes. All rights
            reserved.
          </span>
          <span className="flex items-center gap-1.5">
            <Star size={11} className="text-gold-500" fill="currentColor" />{" "}
            Built with care in Chennai
          </span>
        </div>
      </div>
    </footer>
  );
}
