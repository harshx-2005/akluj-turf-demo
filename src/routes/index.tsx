import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence, useInView } from "framer-motion";
import {
  Phone, MapPin, Instagram, MessageCircle, Mail, ArrowRight, ArrowUpRight, Sparkles,
  Sun, Sunset, Moon, Zap, ShieldCheck, ParkingSquare, Droplets, Lightbulb, Users,
  Trophy, Calendar, ChevronDown, Star, Play, Wind, Target, Building2, ChevronRight, Menu, X, Navigation,
} from "lucide-react";
import heroTurf from "@/assets/hero-turf.jpg";
import turfCloseup from "@/assets/turf-closeup.jpg";
import footballMatch from "@/assets/football-match.jpg";
import cricketMatch from "@/assets/cricket-match.jpg";
import floodlights from "@/assets/floodlights.jpg";
import turfAerial from "@/assets/turf-aerial.jpg";
import boots from "@/assets/boots.jpg";
import entrance from "@/assets/entrance.jpg";
import aklujSignDay from "@/assets/akluj-sign-day.png";
import aklujSignNight from "@/assets/akluj-sign-night.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AKLUJ TURF — Premium Football & Cricket Turf in Akluj" },
      { name: "description", content: "Pro-grade floodlit football & cricket turf in Akluj. Premium artificial grass, safe nets, day & night play. Play More. Pay Smart!" },
      { property: "og:title", content: "AKLUJ TURF — Built for Players. Designed for Champions." },
      { property: "og:description", content: "Premium floodlit football & cricket turf in Akluj. Book your slot today." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Loader />
      <CursorGlow />
      <Nav />
      <main className="relative">
        <Hero />
        <Marquee />
        <Stats />
        <About />
        <Features />
        <Gallery />
        <VideoShowcase />
        <WhyUs />
        <Amenities />
        <Events />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Location />
        <Contact />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}

/* ────────────────────────── Loader ────────────────────────── */
function Loader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const t = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / 1400) * 100);
      setProgress(p);
      if (p >= 100) { clearInterval(t); setTimeout(() => setDone(true), 350); }
    }, 30);
    return () => clearInterval(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[200] grid place-items-center bg-background"
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Logo size="lg" />
              <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[var(--neon)]/15 blur-3xl animate-pulse-glow" />
            </motion.div>
            <div className="h-[2px] w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--neon)] via-white to-[var(--electric)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <div className="font-mono text-xs tracking-[0.4em] text-muted-foreground">
              {Math.floor(progress).toString().padStart(3, "0")}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ────────────────────────── Cursor Glow ────────────────────────── */
function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 200, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 30, mass: 0.4 });
  useEffect(() => {
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--neon)_18%,transparent)_0%,transparent_60%)] mix-blend-screen md:block"
    />
  );
}

/* ────────────────────────── Logo ────────────────────────── */
function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? "h-14" : size === "sm" ? "h-7" : "h-9";
  return (
    <div className={`flex items-center gap-2.5 ${dim}`}>
      <div className="relative grid h-full aspect-square place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)] to-[oklch(0.78_0.2_160)] text-primary-foreground shadow-[0_0_30px_-5px_var(--neon)]">
        <span className="font-display text-base font-extrabold">A</span>
        <div className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
      </div>
      <div className="leading-none">
        <div className="font-display text-sm font-bold tracking-widest">AKLUJ</div>
        <div className="font-display text-[10px] font-medium tracking-[0.4em] text-muted-foreground">TURF</div>
      </div>
    </div>
  );
}

/* ────────────────────────── Nav ────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["About", "#about"], ["Features", "#features"], ["Gallery", "#gallery"],
    ["Pricing", "#pricing"], ["Contact", "#contact"],
  ] as const;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className={`flex items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-500 ${scrolled ? "glass shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)]" : "bg-transparent"}`}>
          <a href="#top"><Logo /></a>
          <nav className="hidden items-center gap-1 md:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="group relative rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                {label}
                <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--neon)] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="tel:+919158413101" className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-muted-foreground hover:bg-white/5 sm:inline-flex">
              <Phone className="h-3.5 w-3.5" /> +91 91584 41310
            </a>
            <a href="#contact" className="magnetic-btn group inline-flex items-center gap-2 rounded-full bg-[var(--neon)] px-4 py-2 text-xs font-semibold text-primary-foreground shadow-[0_0_30px_-8px_var(--neon)] transition hover:scale-[1.03]">
              Book Slot <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button onClick={() => setOpen((v) => !v)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden" aria-label="menu">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="glass mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            >
              {links.map(([l, h]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm hover:bg-white/5">{l}</a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

/* ────────────────────────── Hero ────────────────────────── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] w-full overflow-hidden">
      <motion.div style={{ y, scale: 1.05 }} className="absolute inset-0">
        <img src={heroTurf} alt="" className="h-full w-full object-cover" width={1920} height={1280} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_85%)]" />
      </motion.div>

      {/* moving light beams */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[120%] w-40 -translate-x-1/2 rotate-12 bg-gradient-to-b from-white/20 via-white/5 to-transparent blur-2xl animate-pulse-glow" />
        <div className="absolute right-1/4 top-0 h-[120%] w-40 translate-x-1/2 -rotate-12 bg-gradient-to-b from-[var(--neon)]/20 via-white/5 to-transparent blur-2xl animate-pulse-glow [animation-delay:1.2s]" />
      </div>

      <motion.div style={{ y: yText, opacity }} className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 sm:pb-28 lg:justify-center">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur"
          >
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--neon)] opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--neon)]" /></span>
            <span className="text-[11px] font-medium tracking-[0.25em] text-muted-foreground">OPEN · 7 DAYS · AKLUJ</span>
          </motion.div>

          <h1 className="mt-6 font-display text-[clamp(3rem,11vw,9.5rem)] font-bold leading-[0.9] tracking-tighter">
            {"AKLUJ".split("").map((c, i) => (
              <motion.span key={i} initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.06, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="inline-block">{c}</motion.span>
            ))}
            <span className="ml-3 inline-block text-gradient-neon">
              {"TURF".split("").map((c, i) => (
                <motion.span key={i} initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 + i * 0.06, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="inline-block">{c}</motion.span>
              ))}
            </span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.8 }}
            className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Premium Football & Cricket Turf in Akluj. Experience a professionally
            maintained ground designed for exciting matches, practice sessions and
            unforgettable moments with friends and family.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.8 }}
            className="mt-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-foreground/80">
            <span>BUILT FOR PLAYERS</span><span className="text-[var(--neon)]">/</span><span>DESIGNED FOR CHAMPIONS</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.8 }}
            className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#features" className="magnetic-btn group inline-flex items-center gap-2 rounded-full bg-[var(--neon)] px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_40px_-8px_var(--neon)] transition hover:scale-[1.03]">
              Explore Turf <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/10">
              <Play className="h-4 w-4 text-[var(--neon)]" /> Contact Us
            </a>
          </motion.div>

          {/* Floating glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.9 }}
            className="mt-12 grid grid-cols-2 gap-3 sm:max-w-2xl sm:grid-cols-3 lg:grid-cols-5"
          >
            {[
              { icon: Sparkles, label: "Premium Turf" },
              { icon: Target, label: "Football" },
              { icon: Trophy, label: "Cricket" },
              { icon: Lightbulb, label: "Flood Lights" },
              { icon: ParkingSquare, label: "Parking" },
            ].map(({ icon: Icon, label }, i) => (
              <div key={label} className={`glass animate-float-y rounded-2xl px-3 py-3 [animation-delay:${i * 0.4}s]`}>
                <Icon className="h-4 w-4 text-[var(--neon)]" />
                <div className="mt-2 text-xs font-medium">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground sm:flex">
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <div className="h-10 w-[1px] overflow-hidden bg-white/10">
          <motion.div animate={{ y: [-40, 40] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} className="h-10 w-full bg-[var(--neon)]" />
        </div>
      </motion.div>
    </section>
  );
}

/* ────────────────────────── Marquee ────────────────────────── */
function Marquee() {
  const items = ["PLAY MORE", "PAY SMART", "FOOTBALL", "CRICKET", "FLOODLIT", "OPEN 7 DAYS", "AKLUJ", "PREMIUM TURF"];
  return (
    <div className="relative border-y border-white/5 bg-[var(--charcoal)]/40 py-6">
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
          {[...items, ...items].map((t, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="font-display text-2xl font-bold tracking-tight text-foreground/70 sm:text-4xl">{t}</span>
              <span className="h-2 w-2 rounded-full bg-[var(--neon)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────── Stats ────────────────────────── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = Date.now(); const dur = 1600;
    const tick = () => {
      const p = Math.min(1, (Date.now() - start) / dur);
      setVal(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    tick();
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}
function Stats() {
  const data = [
    { v: 1000, s: "+", l: "Happy Players" },
    { v: 500, s: "+", l: "Matches Played" },
    { v: 5, s: "★", l: "Customer Rating" },
    { v: 7, s: "/7", l: "Days Open" },
  ];
  return (
    <Section id="stats" className="py-20 sm:py-28">
      <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="pointer-events-none absolute -inset-px rounded-3xl ring-1 ring-inset ring-white/10" />
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {data.map((d) => (
            <div key={d.l} className="relative">
              <div className="font-display text-5xl font-bold tracking-tighter text-gradient-neon sm:text-6xl">
                <Counter to={d.v} suffix={d.s} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">{d.l}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ────────────────────────── Helpers ────────────────────────── */
function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`mx-auto max-w-7xl px-4 sm:px-6 ${className}`}>{children}</section>;
}
function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)]" />
      {children}
    </div>
  );
}
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/* ────────────────────────── About ────────────────────────── */
function About() {
  const timeline = [
    { t: "Quality Turf", d: "Pro-grade artificial grass engineered for grip, speed and safe play." },
    { t: "Friendly Environment", d: "A welcoming, family-friendly space for players of all ages." },
    { t: "Well Maintained", d: "Daily upkeep, clean facilities and uncompromised standards." },
    { t: "Great Experience", d: "From kick-off to final whistle — designed to feel like an event." },
  ];
  return (
    <Section id="about" className="py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-[var(--neon)]/10 blur-2xl" />
            <div className="glass relative overflow-hidden rounded-3xl">
              <img src={turfAerial} alt="Aerial view of AKLUJ TURF" className="aspect-[5/6] w-full object-cover" loading="lazy" width={1600} height={1024} />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Est. Akluj</div>
                  <div className="font-display text-2xl font-bold">Stadium Grade.</div>
                </div>
                <div className="glass rounded-2xl px-3 py-2 text-xs">Floodlit 24/7</div>
              </div>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal><Eyebrow>About the Turf</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              A premium ground for <span className="text-gradient-neon">every player</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-muted-foreground">
              AKLUJ TURF is a premium football and cricket turf located in Akluj, Maharashtra.
              Designed for players of all ages, the turf provides a clean, safe and enjoyable
              environment with professionally maintained artificial grass, floodlights for
              evening matches and quality facilities.
            </p>
          </Reveal>
          <div className="mt-10 space-y-1">
            {timeline.map((s, i) => (
              <Reveal key={s.t} delay={0.1 + i * 0.08}>
                <div className="group flex items-start gap-5 border-t border-white/5 py-5">
                  <div className="font-mono text-xs text-muted-foreground">0{i + 1}</div>
                  <div className="flex-1">
                    <div className="font-display text-lg font-semibold">{s.t}</div>
                    <div className="text-sm text-muted-foreground">{s.d}</div>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-[var(--neon)]" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ────────────────────────── Features ────────────────────────── */
function Features() {
  const items = [
    { i: Sparkles, t: "Premium Artificial Turf", d: "FIFA-spec yarn with cushioned infill." },
    { i: Lightbulb, t: "Flood Lights", d: "Stadium-grade lumens for night play." },
    { i: ShieldCheck, t: "Safe Playing Nets", d: "High walls keep every ball in play." },
    { i: Users, t: "Teams & Friends", d: "Perfect for 5-a-side and tournaments." },
    { i: Droplets, t: "Drinking Water", d: "Refill stations and chilled water." },
    { i: ParkingSquare, t: "Parking Available", d: "Ample on-site parking for all." },
    { i: Wind, t: "Spacious Playing Area", d: "Generous run-off and goal zones." },
    { i: Target, t: "Well Maintained", d: "Daily grooming and line-marking." },
    { i: Moon, t: "Day & Night Play", d: "From sunrise sessions to night leagues." },
  ];
  return (
    <Section id="features" className="py-24 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <Reveal><Eyebrow>Facilities</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Everything you need to <span className="text-gradient-neon">play your best</span>.
            </h2>
          </Reveal>
        </div>
        <Reveal><p className="max-w-sm text-sm text-muted-foreground">Every detail tuned for safety, comfort and the love of the game.</p></Reveal>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.04}>
            <FeatureCard icon={it.i} title={it.t} desc={it.d} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
function FeatureCard({ icon: Icon, title, desc }: { icon: typeof Sparkles; title: string; desc: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        setTilt({ rx: (py - 0.5) * -8, ry: (px - 0.5) * 10, mx: px * 100, my: py * 100 });
      }}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 })}
      style={{ transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[var(--charcoal)]/60 p-6 transition-[transform] duration-200"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(400px circle at ${tilt.mx}% ${tilt.my}%, color-mix(in oklab, var(--neon) 18%, transparent), transparent 60%)` }} />
      <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-[var(--neon)] transition group-hover:bg-[var(--neon)] group-hover:text-primary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <div className="mt-6 font-display text-lg font-semibold">{title}</div>
      <div className="mt-1.5 text-sm text-muted-foreground">{desc}</div>
      <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--neon)]" />
    </div>
  );
}

/* ────────────────────────── Gallery ────────────────────────── */
function Gallery() {
  const cats = ["All", "Football", "Cricket", "Night View", "Ground", "Facilities"] as const;
  const [active, setActive] = useState<typeof cats[number]>("All");
  const items = [
    { src: aklujSignNight, cat: "Night View", h: "row-span-2" },
    { src: footballMatch, cat: "Football", h: "" },
    { src: cricketMatch, cat: "Cricket", h: "" },
    { src: aklujSignDay, cat: "Facilities", h: "row-span-2" },
    { src: turfCloseup, cat: "Ground", h: "" },
    { src: boots, cat: "Football", h: "" },
    { src: turfAerial, cat: "Ground", h: "" },
    { src: floodlights, cat: "Night View", h: "" },
    { src: heroTurf, cat: "Ground", h: "" },
    { src: entrance, cat: "Facilities", h: "" },
  ];
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <Section id="gallery" className="py-24 sm:py-32">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <Reveal><Eyebrow>Gallery</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Step <span className="text-gradient-neon">inside the ground</span>.
            </h2>
          </Reveal>
        </div>
        <Reveal>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-2 text-xs transition ${active === c ? "border-[var(--neon)] bg-[var(--neon)] text-primary-foreground" : "border-white/10 text-muted-foreground hover:bg-white/5"}`}>
                {c}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
      <motion.div layout className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence>
          {filtered.map((it, i) => (
            <motion.button
              layout key={it.src + i}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              onClick={() => setLightbox(it.src)}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 ${it.h}`}>
              <img src={it.src} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.25em] text-foreground/90">{it.cat}</div>
              <ArrowUpRight className="absolute right-3 top-3 h-4 w-4 translate-x-1 -translate-y-1 text-foreground opacity-0 transition group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[150] grid place-items-center bg-background/90 p-4 backdrop-blur-xl"
          >
            <motion.img
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              src={lightbox} alt="" className="max-h-[85vh] max-w-[95vw] rounded-2xl object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ────────────────────────── Video Showcase ────────────────────────── */
function VideoShowcase() {
  return (
    <Section className="py-24 sm:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10">
          <img src={floodlights} alt="" className="h-[60vh] w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-center">
            <button className="group relative grid h-20 w-20 place-items-center rounded-full bg-[var(--neon)] text-primary-foreground shadow-[0_0_60px_-10px_var(--neon)] transition hover:scale-110">
              <span className="absolute inset-0 animate-ping rounded-full bg-[var(--neon)]/40" />
              <Play className="h-7 w-7 translate-x-0.5 fill-current" />
            </button>
            <div>
              <Eyebrow>Promo Reel</Eyebrow>
              <h3 className="mt-4 font-display text-3xl font-bold sm:text-5xl">Feel the floodlights.</h3>
              <p className="mt-2 max-w-md px-6 text-sm text-muted-foreground sm:text-base">A glimpse of what it's like to play under the AKLUJ TURF lights.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ────────────────────────── Why Us ────────────────────────── */
function WhyUs() {
  const items = [
    { t: "Professional Turf", d: "Engineered surface for grip and speed.", img: turfCloseup },
    { t: "Excellent Lighting", d: "Crisp visibility for night matches.", img: floodlights },
    { t: "Safe Playing Area", d: "Tall safety nets all around.", img: turfAerial },
    { t: "Affordable Pricing", d: "Honest rates. No surprises.", img: boots },
    { t: "Clean Environment", d: "Maintained daily, respected always.", img: entrance },
    { t: "Perfect Hangout", d: "Where weekends become legendary.", img: footballMatch },
  ];
  return (
    <Section id="why" className="py-24 sm:py-32">
      <Reveal><Eyebrow>Why Play Here</Eyebrow></Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
          A turf that <span className="text-gradient-neon">respects the game</span>.
        </h2>
      </Reveal>
      <div className="mt-12 space-y-6">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.04}>
            <div className={`group grid items-stretch gap-4 sm:grid-cols-[auto_1fr_auto] sm:gap-8 ${i % 2 ? "sm:[direction:rtl]" : ""}`}>
              <div className="relative h-32 w-full overflow-hidden rounded-2xl sm:h-28 sm:w-44 [direction:ltr]">
                <img src={it.img} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className="flex items-center [direction:ltr]">
                <div>
                  <div className="font-display text-2xl font-semibold sm:text-3xl">{it.t}</div>
                  <div className="text-sm text-muted-foreground">{it.d}</div>
                </div>
              </div>
              <div className="hidden items-center [direction:ltr] sm:flex">
                <div className="font-mono text-xs text-muted-foreground">0{i + 1} / 0{items.length}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ────────────────────────── Amenities ────────────────────────── */
function Amenities() {
  const items = ["Washroom", "Parking", "Drinking Water", "Floodlights", "Waiting Area", "Equipment Area", "Safe Entry", "Clean Ground"];
  return (
    <Section className="py-20 sm:py-28">
      <Reveal><Eyebrow>Amenities</Eyebrow></Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-5xl">
          Everything on-site — <span className="text-gradient-neon">nothing missing</span>.
        </h2>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((t, i) => (
          <Reveal key={t} delay={i * 0.03}>
            <div className="glass flex items-center gap-3 rounded-2xl px-4 py-4 transition hover:bg-white/10">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--neon)]/10 text-[var(--neon)]">
                <Zap className="h-4 w-4" />
              </div>
              <div className="text-sm font-medium">{t}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ────────────────────────── Events ────────────────────────── */
function Events() {
  const items = [
    { i: Building2, t: "Corporate Matches", d: "Team-building and corporate leagues." },
    { i: Trophy, t: "School Tournaments", d: "Inter-school cups and finals." },
    { i: Users, t: "Friendly Matches", d: "Weekend games with friends." },
    { i: Calendar, t: "Weekend Leagues", d: "Recurring leagues every weekend." },
    { i: Target, t: "Training Sessions", d: "Structured practice for teams." },
  ];
  return (
    <Section className="py-24 sm:py-32">
      <Reveal><Eyebrow>Events & Tournaments</Eyebrow></Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
          The home of <span className="text-gradient-neon">local sport</span>.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.05}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[var(--charcoal)] to-[var(--graphite)] p-6">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--neon)]/10 blur-3xl transition group-hover:bg-[var(--neon)]/25" />
              <it.i className="h-7 w-7 text-[var(--neon)]" />
              <div className="mt-6 font-display text-xl font-semibold">{it.t}</div>
              <div className="mt-1 text-sm text-muted-foreground">{it.d}</div>
              <div className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-foreground/80">
                Enquire <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ────────────────────────── Pricing ────────────────────────── */
function Pricing() {
  const tiers = [
    { icon: Sun, name: "Morning", time: "6 AM – 10 AM", price: "₹600", per: "/ Hour", extra: "₹1000 / 2 Hours" },
    { icon: Sunset, name: "Day Time", time: "10 AM – 5 PM", price: "₹400", per: "/ Hour", extra: "Best Value" },
    { icon: Sunset, name: "Evening", time: "5 PM – 7 PM", price: "₹600", per: "/ Hour", extra: "₹1000 / 2 Hours", popular: true },
    { icon: Moon, name: "Night", time: "Floodlights ON", price: "₹800", per: "/ Hour", extra: "₹1500 / 2 Hours" },
  ];
  return (
    <Section id="pricing" className="py-24 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Reveal><Eyebrow>Pricing</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Play More. <span className="text-gradient-neon">Pay Smart.</span>
            </h2>
          </Reveal>
        </div>
        <Reveal><p className="max-w-sm text-sm text-muted-foreground">Transparent slot pricing. No special offers on Saturdays & Sundays.</p></Reveal>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiers.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06}>
            <div className={`group relative h-full overflow-hidden rounded-3xl border p-6 transition ${t.popular ? "border-[var(--neon)]/40 bg-gradient-to-b from-[var(--neon)]/10 to-transparent" : "border-white/10 bg-[var(--charcoal)]/60"}`}>
              {t.popular && (
                <div className="absolute right-4 top-4 rounded-full bg-[var(--neon)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">Most Popular</div>
              )}
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 text-[var(--neon)]">
                <t.icon className="h-5 w-5" />
              </div>
              <div className="mt-6 font-display text-lg font-semibold">{t.name}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.time}</div>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold tracking-tighter">{t.price}</span>
                <span className="text-sm text-muted-foreground">{t.per}</span>
              </div>
              <div className="mt-2 text-xs text-foreground/80">{t.extra}</div>
              <a href="#contact" className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${t.popular ? "bg-[var(--neon)] text-primary-foreground hover:scale-[1.03]" : "border border-white/10 hover:bg-white/5"}`}>
                Book Slot <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ────────────────────────── Testimonials ────────────────────────── */
function Testimonials() {
  const reviews = [
    { n: "Rohan P.", r: "Excellent turf quality and great atmosphere. The lights make night matches incredible." },
    { n: "Aniket K.", r: "One of the best football and cricket turfs around Akluj. Highly recommended." },
    { n: "Sanika D.", r: "Very clean, spacious and well maintained. Loved the experience with friends." },
    { n: "Tejas M.", r: "Affordable pricing and a beautiful ground. We come back every weekend." },
    { n: "Onkar S.", r: "Pro-level surface and friendly staff. The floodlights are a game-changer." },
  ];
  return (
    <Section className="py-24 sm:py-32">
      <Reveal><Eyebrow>Reviews</Eyebrow></Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
          Loved by <span className="text-gradient-neon">players in Akluj</span>.
        </h2>
      </Reveal>
      <div className="relative mt-12 overflow-hidden">
        <div className="flex animate-marquee gap-5" style={{ width: "max-content" }}>
          {[...reviews, ...reviews].map((r, i) => (
            <div key={i} className="glass w-[320px] shrink-0 rounded-3xl p-6 sm:w-[380px]">
              <div className="flex items-center gap-1 text-[var(--gold)]">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm text-foreground/90">"{r.r}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[var(--neon)] to-[var(--electric)] font-display text-sm font-bold text-primary-foreground">{r.n[0]}</div>
                <div>
                  <div className="text-sm font-semibold">{r.n}</div>
                  <div className="text-[11px] text-muted-foreground">Verified Player</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </Section>
  );
}

/* ────────────────────────── FAQ ────────────────────────── */
function FAQ() {
  const qa = [
    { q: "Where is AKLUJ TURF located?", a: "Akluj–Velapur Road, Malewadi-A, Akluj, Maharashtra, India." },
    { q: "What sports can I play?", a: "The turf is purpose-built for both football and cricket, with high safety nets and proper line marking." },
    { q: "Do you have floodlights?", a: "Yes — stadium-grade floodlights for evening and night matches." },
    { q: "Are weekends priced differently?", a: "No special offers run on Saturdays & Sundays. Standard slot pricing applies." },
    { q: "Is parking available?", a: "Yes, ample on-site parking is available for all visitors." },
    { q: "How do I book a slot?", a: "Call or WhatsApp us at +91 91584 41310 and we'll confirm your slot instantly." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section className="py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Reveal><Eyebrow>FAQ</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Questions, <span className="text-gradient-neon">answered</span>.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-sm text-muted-foreground">Still curious? Reach us on WhatsApp — we typically reply within minutes.</p>
          </Reveal>
        </div>
        <div className="space-y-2">
          {qa.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left">
                  <span className="font-display text-base font-semibold sm:text-lg">{item.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-muted-foreground transition ${open === i ? "rotate-180 text-[var(--neon)]" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-5 pb-5 text-sm text-muted-foreground">{item.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ────────────────────────── Location ────────────────────────── */
function Location() {
  return (
    <Section className="py-24 sm:py-32">
      <Reveal><Eyebrow>Location</Eyebrow></Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
          Find us in <span className="text-gradient-neon">Akluj</span>.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
            <iframe
              title="AKLUJ TURF Location"
              src="https://www.google.com/maps?q=AKLUJ+TURF,+Akluj,+Maharashtra,+India&output=embed"
              className="absolute inset-0 h-full w-full grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass flex h-full flex-col justify-between rounded-3xl p-6">
            <div className="space-y-5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Address</div>
                <div className="mt-1 font-display text-lg font-semibold">AKLUJ TURF</div>
                <div className="text-sm text-muted-foreground">Akluj–Velapur Road,<br />Malewadi-A, Akluj,<br />Maharashtra, India</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Phone</div>
                <a href="tel:+919158413101" className="mt-1 block font-display text-lg font-semibold hover:text-[var(--neon)]">+91 91584 41310</a>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Hours</div>
                <div className="mt-1 text-sm text-muted-foreground">Open daily · 6 AM – Late Night</div>
              </div>
            </div>
            <a href="https://maps.app.goo.gl/GTK8keJTWVb6Ta1A9" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--neon)] px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:scale-[1.02] active:scale-[0.98]">
              <Navigation className="h-4 w-4" /> Get Directions
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ────────────────────────── Contact ────────────────────────── */
function Contact() {
  const items = [
    { i: Phone, l: "Phone", v: "+91 91584 41310", href: "tel:+919158413101" },
    { i: MessageCircle, l: "WhatsApp", v: "Chat with us", href: "https://wa.me/919158413101" },
    { i: Mail, l: "Email", v: "play@aklujturf.com", href: "mailto:play@aklujturf.com" },
    { i: Instagram, l: "Instagram", v: "@aklujturf", href: "#" },
  ];
  return (
    <Section id="contact" className="py-24 sm:py-32">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[var(--charcoal)] via-[var(--graphite)] to-[var(--charcoal)] p-8 sm:p-14">
        <div className="pointer-events-none absolute -inset-32 -z-0 opacity-50" style={{ backgroundImage: "var(--gradient-mesh)", filter: "blur(80px)" }} />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Get In Touch</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Ready to <span className="text-gradient-neon">book your slot?</span>
            </h2>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Call or WhatsApp us — we usually confirm bookings within minutes.
              Build a team, gather your friends, and play under the lights.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+919158413101" className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-[var(--neon)] px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_40px_-8px_var(--neon)]">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a href="https://wa.me/919158413101" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/10">
                <MessageCircle className="h-4 w-4 text-[var(--neon)]" /> WhatsApp
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {items.map((it) => (
              <a key={it.l} href={it.href} className="group glass rounded-2xl p-5 transition hover:bg-white/10">
                <it.i className="h-5 w-5 text-[var(--neon)]" />
                <div className="mt-4 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{it.l}</div>
                <div className="mt-1 font-display text-base font-semibold">{it.v}</div>
                <ArrowUpRight className="mt-3 h-4 w-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--neon)]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ────────────────────────── Footer ────────────────────────── */
function Footer() {
  return (
    <footer className="relative mt-12 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Premium Football & Cricket Turf in Akluj. Play More. Pay Smart!
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, MessageCircle, Phone, Mail].map((Icon, i) => (
                <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition hover:border-[var(--neon)] hover:text-[var(--neon)]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Quick Links</div>
            <ul className="mt-4 space-y-2 text-sm">
              {[["About", "#about"], ["Features", "#features"], ["Gallery", "#gallery"], ["Pricing", "#pricing"], ["Contact", "#contact"]].map(([l, h]) => (
                <li key={h}><a href={h} className="text-muted-foreground hover:text-foreground">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Visit</div>
            <div className="mt-4 text-sm text-muted-foreground">
              Akluj–Velapur Road,<br />Malewadi-A, Akluj,<br />Maharashtra, India
            </div>
            <a href="tel:+919158413101" className="mt-3 inline-block text-sm font-semibold hover:text-[var(--neon)]">+91 91584 41310</a>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} AKLUJ TURF. All rights reserved.</div>
          <div className="font-mono tracking-[0.25em]">PLAY MORE · PAY SMART</div>
        </div>
      </div>
      {/* Giant text */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[clamp(4rem,18vw,16rem)] font-bold leading-none tracking-tighter text-foreground/[0.04]">
          AKLUJ TURF
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────── Sticky Mobile CTA ────────────────────────── */
function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <div className="glass flex items-center justify-between gap-2 rounded-full p-2 pl-4 shadow-lg">
        <div className="text-xs">
          <div className="font-semibold">Play under the lights</div>
          <div className="text-[10px] text-muted-foreground">Open 7 days · Akluj</div>
        </div>
        <a href="tel:+919158413101" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--neon)] px-4 py-2 text-xs font-semibold text-primary-foreground">
          <Phone className="h-3.5 w-3.5" /> Call
        </a>
      </div>
    </div>
  );
}
