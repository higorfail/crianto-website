"use client";

/* ============================================================
   CRIANTO — Landing institucional (PT-BR). v2
   Monumental, editorial, quiet-luxury.
   Todo motion é acoplado ao scroll — nada anima sem propósito.
   ============================================================ */

import "./crianto.css";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

/* ============================================================
   Scroll engine — um único listener rAF alimenta todos os efeitos
   ============================================================ */
type ScrollFn = (y: number, vh: number) => void;
const scrollFns = new Set<ScrollFn>();
let engineStarted = false;

function startEngine() {
  if (engineStarted || typeof window === "undefined") return;
  engineStarted = true;
  let raf = 0;
  const run = () => {
    raf = 0;
    const y = window.scrollY;
    const vh = window.innerHeight;
    scrollFns.forEach((fn) => fn(y, vh));
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(run); };
  window.addEventListener("scroll", on, { passive: true });
  window.addEventListener("resize", on, { passive: true });
  run();
}

function useScrollFx(fn: ScrollFn) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    startEngine();
    const wrapped: ScrollFn = (y, vh) => ref.current(y, vh);
    scrollFns.add(wrapped);
    wrapped(window.scrollY, window.innerHeight);
    return () => { scrollFns.delete(wrapped); };
  }, []);
}

/* ---------- Brand mark ---------- */
const MARK_PATH = "M54.11,268.69h237.39v22.82H0V0h291.51v53.03c-124.01,0-225.91,94.66-237.39,215.66h0Z";

function Logo({ variant = "wordmark", size = 26, color = "var(--clear)", full = false }: { variant?: "wordmark" | "mark"; size?: number; color?: string; full?: boolean }) {
  const dim: CSSProperties = full ? { width: "100%", height: "auto", display: "block" } : { display: "block" };
  if (variant === "mark") {
    return (
      <svg viewBox="0 0 291.51 291.51" height={full ? undefined : size} fill={color} style={dim} aria-label="CRIANTO">
        <path d={MARK_PATH} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 559.49 88.37" height={full ? undefined : size} fill={color} style={dim} aria-label="CRIANTO">
      <rect x="170.39" y=".87" width="14.73" height="86.39" />
      <path d="M210.69,7.54h61.68v16.01c-7.36-3.24-15.93-5.12-25.17-5.12-26.76,0-48.46,15.61-48.46,34.86s21.69,34.84,48.46,34.84c9.24,0,17.82-1.89,25.17-5.12v4.26h14.73V7.54h.08V.84h-76.5v6.69ZM272.38,73.04c-6.16,6.19-15.14,10.12-25.17,10.12-18.59,0-33.64-13.38-33.64-29.87s15.06-29.9,33.64-29.9c10.04,0,19.01,3.93,25.17,10.12v39.54Z" />
      <polygon points="373.57 69.38 324.21 .9 312.34 .9 312.33 .9 306.89 .9 306.89 87.49 313.56 87.49 313.56 12.94 367.25 87.41 373.57 87.41 373.57 87.44 380.23 87.44 380.23 78.62 380.23 .85 373.57 .85 373.57 69.38" />
      <polygon points="472.86 .86 436.93 .86 436.93 .77 422.2 .77 422.2 .86 386.28 .86 386.28 7.52 422.2 7.52 422.2 87.16 436.93 87.16 436.93 7.52 472.86 7.52 472.86 .86" />
      <path d="M510.55.05c-27,0-48.91,19.78-48.91,44.16s21.91,44.16,48.91,44.16,48.94-19.78,48.94-44.16S537.58.05,510.55.05ZM510.55,82.07c-18.75,0-33.96-16.97-33.96-37.86s15.21-37.86,33.96-37.86,33.96,16.97,33.96,37.86-15.19,37.86-33.96,37.86Z" />
      <path d="M0,44.16c0,24.38,25.46,44.16,56.85,44.16,10.84,0,20.93-2.4,29.55-6.48v-12.63c-7.23,7.84-17.77,12.82-29.55,12.82-21.79,0-39.48-16.97-39.48-37.86S35.06,6.29,56.85,6.29c11.78,0,22.32,4.97,29.55,12.81V6.48C77.78,2.4,67.69,0,56.85,0,25.46,0,0,19.78,0,44.16Z" />
      <path d="M118.6,5.18c-.74.29-1.46.61-2.18.93V.77h-14.73v86.39h14.73V13.2c1.44-.79,2.92-1.54,4.49-2.16,13.18-5.2,27.35-3.05,37.77,4.41V1.98c-12.08-3.03-26.26-2.24-40.08,3.21Z" />
    </svg>
  );
}

/* ---------- Primitives ---------- */
function Eyebrow({ children, index, tone = "muted", style }: { children?: ReactNode; index?: number; tone?: "muted" | "onDark"; style?: CSSProperties }) {
  const color = tone === "onDark" ? "var(--text-on-dark-muted)" : "var(--text-muted)";
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "7px 14px", border: "1px solid var(--border-hairline)", borderRadius: "var(--radius-pill)", fontSize: "10.5px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color, background: "rgba(238,232,225,0.02)", ...style }}>
      {index != null && <span style={{ fontFamily: "var(--font-mono)", opacity: 0.7 }}>{String(index).padStart(2, "0")}</span>}
      {index != null && <span aria-hidden style={{ width: "18px", height: "1px", background: "currentColor", opacity: 0.5 }} />}
      {children}
    </div>
  );
}

function Button({ variant = "primary", size = "md", children, onClick, style }: { variant?: "primary" | "secondary" | "ghost"; size?: "sm" | "md" | "lg"; children?: ReactNode; onClick?: () => void; style?: CSSProperties }) {
  const [h, setH] = useState(false);
  const sizes = { sm: "8px 16px", md: "13px 24px", lg: "16px 32px" };
  const base: CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: "10px", padding: sizes[size],
    fontFamily: "var(--font-text)", fontSize: size === "lg" ? "14px" : "12.5px", fontWeight: 500,
    letterSpacing: "0.14em", textTransform: "uppercase", lineHeight: 1, borderRadius: "var(--radius-md)",
    border: "1px solid transparent", cursor: "pointer", transition: "all var(--dur-fast) var(--ease-standard)", whiteSpace: "nowrap",
  };
  const variants: Record<string, CSSProperties> = {
    primary: { background: h ? "var(--accent-hover)" : "var(--accent)", color: "var(--accent-contrast)", borderColor: h ? "var(--accent-hover)" : "var(--accent)" },
    secondary: { background: h ? "var(--surface-sunken)" : "transparent", color: "var(--text-strong)", borderColor: "var(--border-strong)" },
    ghost: { background: h ? "var(--surface-sunken)" : "transparent", color: "var(--text-strong)" },
  };
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ ...base, ...variants[variant], ...style }}>{children}</button>
  );
}

/* ---------- Plate — material tonal, sem grid ---------- */
function Plate({ ratio = "4 / 5", label, code, tone = "dark", style }: { ratio?: string; label?: string; code?: string; tone?: "dark" | "walnut" | "navy"; style?: CSSProperties }) {
  const grounds: Record<string, string> = {
    dark: "radial-gradient(120% 100% at 20% 0%, #232838 0%, #12151f 52%, #0a0c11 100%)",
    navy: "radial-gradient(130% 110% at 75% 10%, #2b3450 0%, #171c2c 55%, #0b0d13 100%)",
    walnut: "radial-gradient(120% 100% at 25% 5%, #4a4038 0%, #2b251f 55%, #14110d 100%)",
  };
  const fg = "rgba(238,232,225,0.5)";
  return (
    <div style={{
      position: "relative", aspectRatio: ratio, overflow: "hidden", borderRadius: "var(--radius-sm)",
      background: grounds[tone], ...style,
    }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(6,7,10,0.55) 100%)" }} />
      <span style={{ position: "absolute", top: 14, left: 14, fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.16em", textTransform: "uppercase", color: fg }}>{code}</span>
      <span style={{ position: "absolute", bottom: 14, left: 14, fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.16em", textTransform: "uppercase", color: fg }}>{label}</span>
    </div>
  );
}

/* ---------- scroll reveal ---------- */
function Reveal({ children, delay = 0, style }: { children?: ReactNode; delay?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); obs.disconnect(); } }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [seen]);
  return (
    <div ref={ref} className="cr-reveal" data-seen={seen} style={{ "--cr-delay": `${delay}ms`, ...style } as CSSProperties}>
      {children}
    </div>
  );
}

/* ---------- barra de progresso da leitura ---------- */
function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFx((y) => {
    const el = ref.current;
    if (!el) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    el.style.transform = `scaleX(${total > 0 ? Math.min(1, y / total) : 0})`;
  });
  return <div ref={ref} aria-hidden style={{ position: "fixed", top: 0, left: 0, right: 0, height: "1px", background: "var(--brass)", transformOrigin: "0 50%", transform: "scaleX(0)", zIndex: 200, opacity: 0.9 }} />;
}

/* ---------- dados ---------- */
type Case = { id: string; cat: string; title: string; place: string; year: string; code: string; tone: "dark" | "walnut" | "navy" };

const CASES: Case[] = [
  { id: "meridian", cat: "Residencial", title: "Meridian", place: "Balneário Camboriú", year: "2026", code: "PRJ-01", tone: "navy" },
  { id: "caisnorte", cat: "Waterfront", title: "Cais Norte", place: "Itapema", year: "2025", code: "PRJ-02", tone: "walnut" },
  { id: "atelier", cat: "Hospitality", title: "Atelier House", place: "Comporta, PT", year: "2025", code: "PRJ-03", tone: "dark" },
  { id: "solar", cat: "Residencial", title: "Solar Nine", place: "Madrid, ES", year: "2024", code: "PRJ-04", tone: "walnut" },
];

const SERVICES = [
  { n: 1, t: "Branding & Identidade", d: "Naming, tipografia e sistema visual feitos para durar." },
  { n: 2, t: "Arquitetura de Visualização", d: "Imagens com a contenção de uma monografia de arquitetura." },
  { n: 3, t: "Storytelling", d: "A narrativa que posiciona o empreendimento antes dele existir." },
  { n: 4, t: "Imagens com IA", d: "Prática de imagem ágil, dirigida com o mesmo olhar editorial." },
];

const STATS = [
  { v: 40, suffix: "+", label: "Lançamentos" },
  { v: 8.2, prefix: "R$ ", suffix: " bi", label: "VGV posicionado", dec: 1 },
  { v: 15, suffix: "", label: "Cidades" },
  { v: 96, suffix: "%", label: "Vendido na planta" },
];

const CLIENTS = ["ALVARIA", "NÓRDICA", "MARÉ", "PORTO CAPITAL", "SANTORO", "VELA"];

/* ---------- count-up ---------- */
function useInView(threshold = 0.4): [RefObject<HTMLElement | null>, boolean] {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); obs.disconnect(); } }), { threshold });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}

function CountUp({ value, dec = 0, prefix = "", suffix = "", run }: { value: number; dec?: number; prefix?: string; suffix?: string; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf: number, start: number | undefined;
    const tick = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / 1600, 1);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick); else setN(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, value]);
  return <span>{prefix}{n.toFixed(dec).replace(".", ",")}{suffix}</span>;
}

/* ---------- section head ---------- */
function Head({ eyebrow, title, index, align = "center", aside }: { eyebrow: string; title: string; index?: number; align?: "center" | "left" | "split"; aside?: ReactNode }) {
  if (align === "split") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "end", gap: "40px", maxWidth: "1200px", margin: "0 auto 56px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(30px,4vw,56px)", letterSpacing: "-0.025em", color: "var(--clear)", lineHeight: 1.06, maxWidth: "18ch", margin: 0 }}>{title}</h2>
        </div>
        {aside ? <div style={{ fontFamily: "var(--font-text)", fontSize: "14px", lineHeight: 1.6, color: "var(--text-on-dark-muted)", maxWidth: "30ch", textAlign: "left", paddingBottom: "6px" }}>{aside}</div> : null}
      </div>
    );
  }
  const left = align === "left";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: left ? "flex-start" : "center", textAlign: left ? "left" : "center", gap: "22px", maxWidth: left ? "1200px" : "none", margin: left ? "0 auto 64px" : "0 0 64px" }}>
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(30px,4vw,56px)", letterSpacing: "-0.025em", color: "var(--clear)", lineHeight: 1.06, maxWidth: "16ch", margin: 0 }}>{title}</h2>
    </div>
  );
}

/* ---------- nav ---------- */
function Nav({ onEnquire }: { onEnquire: () => void }) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > 24);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center",
      padding: s ? "16px 48px" : "28px 48px",
      background: s ? "rgba(12,14,20,0.82)" : "transparent",
      backdropFilter: s ? "blur(12px)" : "none",
      borderBottom: `1px solid ${s ? "var(--border-hairline)" : "transparent"}`,
      transition: "all var(--dur-base) var(--ease-standard)",
    }}>
      <div style={{ justifySelf: "start" }}><Logo variant="wordmark" size={21} /></div>
      <nav style={{ display: "flex", gap: "34px", justifySelf: "center" }}>
        {["Estúdio", "Serviços", "Projetos", "Contato"].map((l) => (
          <a key={l} href="#" onClick={(e) => e.preventDefault()} style={{ fontFamily: "var(--font-text)", fontSize: "12px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--clear)", opacity: 0.85 }}>{l}</a>
        ))}
      </nav>
      <div style={{ justifySelf: "end" }}><Button variant="secondary" size="sm" onClick={onEnquire}>Contato</Button></div>
    </header>
  );
}

/* ============================================================
   HERO — tipografia monumental, marca como arquitetura cortada.
   A marca entra pela borda direita como uma planta baixa gigante
   e gira/desloca conforme o scroll. O texto sai em parallax.
   ============================================================ */
function HeroLight() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFx((y, vh) => {
    const el = ref.current;
    if (!el) return;
    const p = Math.min(1, y / vh);
    el.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(${1 + p * 0.18})`;
  });
  return (
    <div ref={ref} aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", willChange: "transform" }}>
      {/* amanhecer — bloom principal atrás do headline */}
      <div className="cr-ignite" style={{ position: "absolute", left: "50%", bottom: "-52vh", width: "150vw", height: "100vh", transform: "translateX(-50%)", background: "radial-gradient(50% 50% at 50% 50%, rgba(238,232,225,0.16) 0%, rgba(185,161,126,0.08) 34%, rgba(169,173,184,0.03) 58%, transparent 74%)", filter: "blur(28px)" }} />
      {/* linha de horizonte — lente de luz */}
      <div className="cr-ignite" style={{ position: "absolute", left: "6%", right: "6%", bottom: "26vh", height: "1.5px", background: "linear-gradient(90deg, transparent, rgba(238,232,225,0.35) 28%, rgba(238,232,225,0.75) 50%, rgba(238,232,225,0.35) 72%, transparent)", filter: "blur(0.6px)", opacity: 0.55 }} />
      {/* reflexo frio no topo — profundidade atmosférica */}
      <div className="cr-ignite" style={{ position: "absolute", left: "50%", top: "-40vh", width: "120vw", height: "70vh", transform: "translateX(-50%)", background: "radial-gradient(50% 50% at 50% 50%, rgba(169,173,184,0.07) 0%, transparent 65%)", filter: "blur(40px)" }} />
    </div>
  );
}

function Hero({ onWork }: { onWork: () => void }) {
  const markRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  useScrollFx((y, vh) => {
    const p = Math.min(1, y / vh); // progresso de saída do hero
    if (markRef.current) {
      markRef.current.style.transform = `translate3d(${p * 14}vw, ${p * -6}vh, 0) rotate(${-8 + p * 14}deg)`;
      markRef.current.style.opacity = String(0.12 * (1 - p * 0.9));
    }
    if (contentRef.current) {
      contentRef.current.style.transform = `translate3d(0, ${y * -0.18}px, 0)`;
      contentRef.current.style.opacity = String(1 - p * 1.1);
    }
  });
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 48px 64px", overflow: "hidden", background: "radial-gradient(140% 100% at 80% -10%, #1a1f30 0%, var(--obsidian) 55%, #0a0c11 100%)" }}>
      <HeroLight />
      {/* marca cortada — planta arquitetônica, só contorno */}
      <div ref={markRef} aria-hidden style={{ position: "absolute", top: "-16vh", right: "-24vw", width: "min(78vw, 900px)", opacity: 0.12, willChange: "transform, opacity" }}>
        <svg viewBox="0 0 291.51 291.51" style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}>
          <path d={MARK_PATH} fill="none" stroke="var(--clear)" strokeWidth="0.5" />
          <path d={MARK_PATH} fill="none" stroke="var(--brass)" strokeWidth="0.3" transform="translate(6,6)" opacity="0.7" />
        </svg>
      </div>

      <div ref={contentRef} style={{ position: "relative", zIndex: 1, willChange: "transform, opacity" }}>
        <div className="cr-line-mask"><div className="cr-line" style={{ animationDelay: "80ms" }}>
          <Eyebrow tone="onDark">Estúdio de Inteligência Visual</Eyebrow>
        </div></div>

        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(56px,11vw,176px)", lineHeight: 0.94, letterSpacing: "-0.045em", color: "var(--clear)", margin: "28px 0 0" }}>
          <span className="cr-line-mask"><span className="cr-line" style={{ animationDelay: "220ms" }}>O desejo,</span></span>
          <span className="cr-line-mask"><span className="cr-line" style={{ animationDelay: "380ms" }}>antes da obra.</span></span>
        </h1>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "40px", marginTop: "48px", flexWrap: "wrap" }}>
          <div className="cr-line-mask"><div className="cr-line" style={{ animationDelay: "560ms" }}>
            <p style={{ fontFamily: "var(--font-text)", fontSize: "clamp(15px,1.3vw,18px)", lineHeight: 1.6, color: "var(--text-on-dark-muted)", maxWidth: "38ch", margin: 0 }}>
              Branding, imagem e narrativa para lançamentos imobiliários premium.
            </p>
          </div></div>
          <div className="cr-line-mask"><div className="cr-line" style={{ animationDelay: "700ms", display: "flex", gap: "18px", alignItems: "center" }}>
            <Button size="lg" onClick={onWork}>Ver projetos →</Button>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-faint)" }}>BC · Brasil — Global</span>
          </div></div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   MARQUEE — letreiro monumental movido pelo scroll.
   Não anda sozinho: cada pixel de rolagem move o texto.
   ============================================================ */
function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useScrollFx((_, vh) => {
    const el = ref.current, track = trackRef.current;
    if (!el || !track) return;
    const r = el.getBoundingClientRect();
    const progress = (vh - r.top) / (vh + r.height); // 0 → 1 enquanto cruza a tela
    track.style.transform = `translate3d(${-progress * 34}%, 0, 0)`;
  });
  const text = "CRIANTO — VISUAL INTELLIGENCE — ";
  return (
    <div ref={ref} aria-hidden style={{ overflow: "hidden", padding: "88px 0", borderTop: "1px solid var(--border-hairline)", borderBottom: "1px solid var(--border-hairline)", background: "var(--obsidian)" }}>
      <div ref={trackRef} style={{ display: "flex", whiteSpace: "nowrap", willChange: "transform" }}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="cr-outline" style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(72px,12vw,180px)", lineHeight: 1, letterSpacing: "-0.02em", paddingRight: "0.6em" }}>{text}</span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   LIGHTBREAK — manifesto no centro de um horizonte de luz.
   O bloom acende conforme a seção centraliza no viewport.
   ============================================================ */
function LightBreak() {
  const secRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  useScrollFx((_, vh) => {
    const sec = secRef.current, glow = glowRef.current, line = lineRef.current;
    if (!sec || !glow || !line) return;
    const r = sec.getBoundingClientRect();
    const c = 1 - Math.min(1, Math.abs(r.top + r.height / 2 - vh / 2) / (vh * 0.9)); // 0→1, pico no centro
    glow.style.opacity = String(0.15 + c * 0.85);
    glow.style.transform = `translateX(-50%) scale(${0.72 + c * 0.4})`;
    line.style.opacity = String(c * 0.9);
    line.style.transform = `scaleX(${0.35 + c * 0.65})`;
  });
  return (
    <section ref={secRef} style={{ position: "relative", minHeight: "88vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 48px", overflow: "hidden", background: "linear-gradient(180deg, var(--obsidian) 0%, #0a0c11 50%, var(--obsidian) 100%)" }}>
      <div ref={glowRef} aria-hidden style={{ position: "absolute", left: "50%", top: "50%", width: "160vw", height: "70vh", transform: "translateX(-50%) scale(0.72)", marginTop: "-35vh", background: "radial-gradient(50% 42% at 50% 52%, rgba(238,232,225,0.20) 0%, rgba(185,161,126,0.09) 32%, rgba(169,173,184,0.04) 55%, transparent 72%)", filter: "blur(26px)", opacity: 0.15, willChange: "transform, opacity" }} />
      <div ref={lineRef} aria-hidden style={{ position: "absolute", left: "8%", right: "8%", top: "50%", height: "1.5px", background: "linear-gradient(90deg, transparent, rgba(238,232,225,0.45) 30%, rgba(238,232,225,0.9) 50%, rgba(238,232,225,0.45) 70%, transparent)", filter: "blur(0.5px)", opacity: 0, transformOrigin: "50% 50%", willChange: "transform, opacity" }} />
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "30px" }}>
        <Reveal><Eyebrow tone="onDark">Manifesto</Eyebrow></Reveal>
        <Reveal delay={140}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(34px,5vw,76px)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "var(--clear)", margin: 0, maxWidth: "17ch", textShadow: "0 1px 40px rgba(12,14,20,0.5)" }}>
            Luz, proporção e silêncio — antes do concreto.
          </h2>
        </Reveal>
        <Reveal delay={280}>
          <p style={{ fontFamily: "var(--font-text)", fontSize: "15px", lineHeight: 1.7, color: "var(--text-on-dark-muted)", maxWidth: "44ch", margin: 0 }}>
            O valor de um empreendimento se decide na primeira imagem. Nós desenhamos essa imagem.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- sobre ---------- */
function About() {
  return (
    <section style={{ padding: "128px 48px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(48px,7vw,120px)", maxWidth: "1200px", margin: "0 auto", alignItems: "start" }}>
        <Reveal style={{ position: "sticky", top: "120px" }}>
          <Eyebrow index={1} style={{ marginBottom: "28px" }}>O Estúdio</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(30px,3.6vw,52px)", lineHeight: 1.1, letterSpacing: "-0.025em", color: "var(--clear)", margin: 0 }}>
            Não fazemos renders. Somos a mente editorial de um lançamento.
          </h2>
        </Reveal>
        <Reveal delay={160} style={{ display: "flex", flexDirection: "column", gap: "32px", paddingTop: "8px" }}>
          <p style={{ fontFamily: "var(--font-text)", fontSize: "clamp(16px,1.3vw,18px)", lineHeight: 1.7, color: "var(--text-on-dark-muted)", margin: 0 }}>
            Construímos desejo, posicionamento e valor percebido antes da primeira parede. Da direção criativa à imagem final, cada peça reforça o mesmo ponto de vista.
          </p>
          <div style={{ borderTop: "1px solid var(--border-hairline)" }}>
            {["Editorial, não corporativo", "Arquitetônico, não tecnológico", "Premium, não chamativo", "Atemporal, não passageiro"].map((t, i) => (
              <div key={t} className="cr-row">
                <span className="cr-row-n">/{String(i + 1).padStart(2, "0")}</span>
                <span className="cr-row-t">{t}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- serviços ---------- */
function Services() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section style={{ padding: "128px 48px", background: "var(--onyx)", borderTop: "1px solid var(--border-hairline)" }}>
      <Reveal><Head index={2} align="split" eyebrow="O que fazemos" title="Um olhar editorial, em cada superfície." aside="Quatro disciplinas, uma direção. Combinadas ou isoladas, ao longo de todo o lançamento." /></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "var(--border-hairline)", border: "1px solid var(--border-hairline)", maxWidth: "1100px", margin: "0 auto" }}>
        {SERVICES.map((s, i) => (
          <Reveal key={s.n} delay={i * 110}>
          <div onMouseEnter={() => setHover(s.n)} onMouseLeave={() => setHover(null)}
            style={{ background: hover === s.n ? "var(--obsidian-raised)" : "var(--onyx)", padding: "48px", minHeight: "240px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", transition: "background var(--dur-base) var(--ease-standard)", cursor: "default" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: "0.16em", color: hover === s.n ? "var(--brass)" : "var(--text-faint)", transition: "color var(--dur-base)" }}>{String(s.n).padStart(2, "0")} / 04</span>
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "clamp(24px,2.6vw,34px)", color: "var(--clear)", letterSpacing: "-0.01em", margin: "0 0 12px" }}>{s.t}</h3>
              <p style={{ fontFamily: "var(--font-text)", fontSize: "15px", lineHeight: 1.6, color: "var(--text-on-dark-muted)", margin: 0, maxWidth: "34ch" }}>{s.d}</p>
            </div>
          </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- processo — minimal, numerado ---------- */
const STEPS = [
  { n: 1, t: "Imersão", d: "Mercado, terreno, produto e concorrência — o diagnóstico que orienta tudo." },
  { n: 2, t: "Direção criativa", d: "O ponto de vista do lançamento: conceito, tom e território visual." },
  { n: 3, t: "Sistema de marca", d: "Naming, identidade e tipografia desenhados para o padrão do produto." },
  { n: 4, t: "Produção de imagem", d: "Visualização e imagem editorial, dirigidas com o mesmo olhar." },
  { n: 5, t: "Lançamento", d: "Materiais de venda e campanha, consistentes em cada superfície." },
];

function Process() {
  return (
    <section style={{ padding: "128px 48px", borderTop: "1px solid var(--border-hairline)" }}>
      <Reveal><Head index={3} align="split" eyebrow="Como trabalhamos" title="Cinco etapas, um único ponto de vista." aside="Da imersão ao lançamento, o mesmo time dirige estratégia, marca e imagem." /></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1px", background: "var(--border-hairline)", border: "1px solid var(--border-hairline)", maxWidth: "1200px", margin: "0 auto" }}>
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 90}>
            <div style={{ background: "var(--obsidian)", padding: "36px 28px", minHeight: "260px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "40px" }}>
              <span style={{ alignSelf: "flex-start", fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.16em", color: "var(--text-faint)", padding: "6px 12px", border: "1px solid var(--border-hairline)", borderRadius: "var(--radius-pill)" }}>{String(s.n).padStart(2, "0")}</span>
              <div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "20px", color: "var(--clear)", letterSpacing: "-0.005em", margin: "0 0 10px" }}>{s.t}</h3>
                <p style={{ fontFamily: "var(--font-text)", fontSize: "13.5px", lineHeight: 1.6, color: "var(--text-on-dark-muted)", margin: 0 }}>{s.d}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- projeto com parallax interno ---------- */
function ParallaxPlate({ tone, code, label }: { tone: Case["tone"]; code: string; label: string }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  useScrollFx((_, vh) => {
    const outer = outerRef.current, inner = innerRef.current;
    if (!outer || !inner) return;
    const r = outer.getBoundingClientRect();
    const centered = (r.top + r.height / 2 - vh / 2) / vh; // -0.5 → 0.5
    inner.style.transform = `translate3d(0, ${centered * -9}%, 0)`;
  });
  return (
    <div ref={outerRef} style={{ overflow: "hidden", borderRadius: "var(--radius-sm)" }}>
      <div ref={innerRef} style={{ margin: "-7% 0", willChange: "transform" }}>
        <div data-img style={{ transition: "transform var(--dur-reveal) var(--ease-standard)" }}>
          <Plate ratio="16 / 11" tone={tone} code={code} label={label} />
        </div>
      </div>
    </div>
  );
}

function Work({ onOpen }: { onOpen: (p: Case) => void }) {
  return (
    <section style={{ padding: "128px 48px", borderTop: "1px solid var(--border-hairline)" }}>
      <Reveal><Head index={4} align="left" eyebrow="Projetos" title="Lançamentos posicionados como arquitetura." /></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "32px 48px", maxWidth: "1200px", margin: "0 auto" }}>
        {CASES.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 140} style={{ marginTop: i % 2 === 1 ? "72px" : "0" }}>
          <div onClick={() => onOpen(p)} style={{ cursor: "pointer" }}
            onMouseEnter={(e) => { const img = e.currentTarget.querySelector<HTMLElement>("[data-img]"); if (img) img.style.transform = "scale(1.04)"; }}
            onMouseLeave={(e) => { const img = e.currentTarget.querySelector<HTMLElement>("[data-img]"); if (img) img.style.transform = "scale(1)"; }}>
            <ParallaxPlate tone={p.tone} code={p.code} label={p.place} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: "18px", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontFamily: "var(--font-text)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-muted)" }}>{p.cat} · {p.place}</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "28px", letterSpacing: "-0.01em", color: "var(--clear)" }}>{p.title}</span>
              </div>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-faint)" }}>{p.year}</span>
            </div>
          </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- números ---------- */
function Proof() {
  const [ref, run] = useInView(0.4);
  return (
    <section ref={ref as RefObject<HTMLElement>} style={{ padding: "120px 48px", background: "var(--onyx)", borderTop: "1px solid var(--border-hairline)", borderBottom: "1px solid var(--border-hairline)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "40px", maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
        {STATS.map((s, i) => (
          <Reveal key={i} delay={i * 90}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(40px,5vw,84px)", letterSpacing: "-0.03em", color: "var(--clear)", lineHeight: 1, whiteSpace: "nowrap" }}>
              <CountUp value={s.v} dec={s.dec || 0} prefix={s.prefix || ""} suffix={s.suffix || ""} run={run} />
            </div>
            <div style={{ fontFamily: "var(--font-text)", fontSize: "13px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-on-dark-muted)", marginTop: "16px" }}>{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- prova social ---------- */
function SocialProof() {
  return (
    <section style={{ padding: "120px 48px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)", gap: "clamp(48px,7vw,110px)", alignItems: "end" }}>
          <Reveal>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "56px", color: "var(--brass)", lineHeight: 0.4, display: "block", marginBottom: "20px" }}>&ldquo;</span>
            <blockquote style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(28px,3.6vw,50px)", lineHeight: 1.16, letterSpacing: "-0.02em", color: "var(--clear)", margin: 0 }}>
              Deram um ponto de vista ao empreendimento antes da primeira parede.
            </blockquote>
            <div style={{ marginTop: "32px", fontFamily: "var(--font-text)", fontSize: "13px", letterSpacing: "0.02em", color: "var(--text-on-dark-muted)" }}>
              <strong style={{ color: "var(--clear)", fontWeight: 500 }}>Inês Salgado</strong> · Diretora, Nórdica Group
            </div>
          </Reveal>
          <Reveal delay={180} style={{ display: "flex", flexDirection: "column", borderTop: "1px solid var(--border-hairline)" }}>
            {CLIENTS.map((c) => (
              <span key={c} style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "16px", letterSpacing: "0.08em", color: "var(--text-faint)", padding: "15px 0", borderBottom: "1px solid var(--border-hairline)" }}>{c}</span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- contato ---------- */
function Contact({ formRef }: { formRef: RefObject<HTMLElement | null> }) {
  const [sent, setSent] = useState(false);
  const [focus, setFocus] = useState("");
  const field = (name: string, label: string, type = "text", area = false, full = false) => {
    const isF = focus === name;
    const common = {
      onFocus: () => setFocus(name), onBlur: () => setFocus(""),
      style: { fontFamily: "var(--font-text)", fontSize: "16px", color: "var(--clear)", background: "transparent", border: "none", borderBottom: `1px solid ${isF ? "var(--brass)" : "var(--border-strong)"}`, padding: "10px 2px", outline: "none", width: "100%", transition: "border-color var(--dur-base)", resize: "vertical" } as CSSProperties,
    };
    return (
      <label style={{ display: "flex", flexDirection: "column", gap: "8px", gridColumn: full ? "1 / -1" : "auto" }}>
        <span style={{ fontFamily: "var(--font-text)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-muted)" }}>{label}</span>
        {area ? <textarea rows={3} {...common} /> : <input type={type} {...common} />}
      </label>
    );
  };
  return (
    <section ref={formRef as RefObject<HTMLElement>} style={{ padding: "128px 48px", background: "var(--onyx)", borderTop: "1px solid var(--border-hairline)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.1fr)", gap: "clamp(48px,7vw,110px)", maxWidth: "1200px", margin: "0 auto", alignItems: "start" }}>
        <Reveal style={{ position: "sticky", top: "120px" }}>
          <Eyebrow index={5} style={{ marginBottom: "28px" }}>Contato</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(32px,4vw,58px)", letterSpacing: "-0.025em", color: "var(--clear)", lineHeight: 1.05, margin: 0, maxWidth: "12ch" }}>Conte sobre o lançamento.</h2>
          <div style={{ marginTop: "40px", fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.12em", color: "var(--text-faint)", lineHeight: 2.2 }}>
            STUDIO@CRIANTO.CO<br />BALNEÁRIO CAMBORIÚ · BRASIL<br />ATENDIMENTO GLOBAL
          </div>
        </Reveal>
        <Reveal delay={160} style={{ width: "100%", paddingTop: "6px" }}>
          {sent ? (
            <div style={{ padding: "20px 0" }}>
              <Eyebrow style={{ marginBottom: "16px" }}>Recebido</Eyebrow>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "32px", color: "var(--clear)", letterSpacing: "-0.01em" }}>Obrigado. Retornamos em breve.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px" }}>
              {field("name", "Nome")}
              {field("email", "E-mail", "email")}
              {field("dev", "Empreendimento")}
              {field("loc", "Cidade")}
              {field("brief", "Briefing", "text", true, true)}
              <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-start", marginTop: "8px" }}>
                <Button size="lg">Enviar →</Button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER — o wordmark fecha a página em escala total,
   subindo do rodapé conforme o scroll chega ao fim.
   ============================================================ */
function Footer() {
  const wmRef = useRef<HTMLDivElement>(null);
  useScrollFx((_, vh) => {
    const el = wmRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (vh - r.top) / (r.height + vh * 0.3)));
    el.style.transform = `translate3d(0, ${(1 - p) * 34}%, 0)`;
    el.style.opacity = String(0.25 + p * 0.75);
  });
  return (
    <footer style={{ padding: "72px 48px 0", background: "var(--obsidian)", borderTop: "1px solid var(--border-hairline)", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "40px", flexWrap: "wrap", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.14em", color: "var(--text-faint)", textTransform: "uppercase", lineHeight: 2 }}>
          © 2026 CRIANTO<br />VISUAL INTELLIGENCE FOR LAUNCHES
        </div>
        <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
          {["Estúdio", "Serviços", "Projetos", "Instagram", "LinkedIn", "Contato"].map((i) => (
            <a key={i} href="#" onClick={(e) => e.preventDefault()} style={{ fontFamily: "var(--font-text)", fontSize: "13px", letterSpacing: "0.06em", color: "var(--clear)", opacity: 0.8 }}>{i}</a>
          ))}
        </div>
      </div>
      <div ref={wmRef} style={{ marginTop: "80px", willChange: "transform, opacity" }}>
        <Logo variant="wordmark" full color="var(--clear)" />
      </div>
      <div style={{ height: "48px" }} />
    </footer>
  );
}

/* ---------- detalhe (overlay) ---------- */
function Detail({ project, onClose }: { project: Case | null; onClose: () => void }) {
  if (!project) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1100, background: "var(--obsidian)", overflowY: "auto" }}>
      <div style={{ position: "sticky", top: 0, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 48px", background: "rgba(12,14,20,0.9)", backdropFilter: "blur(10px)", borderBottom: "1px solid var(--border-hairline)" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-muted)" }}>{project.code} · {project.cat}</span>
        <button onClick={onClose} style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "var(--font-text)", fontSize: "12px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--clear)" }}>Fechar ✕</button>
      </div>
      <div style={{ padding: "56px 48px 96px", maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
        <Eyebrow tone="onDark" style={{ marginBottom: "24px" }}>{project.place} · {project.year}</Eyebrow>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(44px,7vw,96px)", letterSpacing: "-0.03em", color: "var(--clear)", lineHeight: 1.0, margin: 0 }}>{project.title}</h1>
        <p style={{ fontFamily: "var(--font-text)", fontSize: "18px", lineHeight: 1.6, color: "var(--text-on-dark-muted)", maxWidth: "52ch", margin: "28px auto 0" }}>Identidade completa de lançamento — naming, sistema de marca e uma série de imagens que posicionaram o empreendimento antes da obra.</p>
        <div style={{ marginTop: "48px" }}><Plate ratio="16 / 9" tone={project.tone} code="PLATE 01" label={project.title} /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", marginTop: "32px" }}>
          <Plate ratio="4 / 5" tone="dark" code="PLATE 02" label="Identidade" />
          <Plate ratio="4 / 5" tone="walnut" code="PLATE 03" label="Materialidade" />
        </div>
      </div>
    </div>
  );
}

/* ---------- página ---------- */
export default function LandingPage() {
  const [project, setProject] = useState<Case | null>(null);
  const formRef = useRef<HTMLElement>(null);
  const workRef = useRef<HTMLDivElement>(null);
  const to = (r: RefObject<HTMLElement | null>) => r.current && window.scrollTo({ top: r.current.offsetTop - 72, behavior: "smooth" });
  return (
    <div className="crianto-dark" style={{ background: "var(--surface-page)" }}>
      <ScrollProgress />
      <Nav onEnquire={() => to(formRef)} />
      <Hero onWork={() => to(workRef)} />
      <Marquee />
      <About />
      <Services />
      <LightBreak />
      <Process />
      <div ref={workRef}><Work onOpen={setProject} /></div>
      <Proof />
      <SocialProof />
      <Contact formRef={formRef} />
      <Footer />
      <Detail project={project} onClose={() => setProject(null)} />
      <div className="cr-grain" aria-hidden />
    </div>
  );
}
