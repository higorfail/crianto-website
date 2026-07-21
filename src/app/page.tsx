"use client";

/* ============================================================
   CRIANTO — Landing minimalista (PT-BR). v4
   Hero de luz → O que fazemos (com método) → Projetos → Contato.
   Todo motion é acoplado ao scroll. Tipografia contida.
   (A versão completa anterior está em versions/ e no git.)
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
    <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "7px 14px", border: "1px solid rgba(238,232,225,0.13)", borderRadius: "var(--radius-pill)", fontSize: "10.5px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color, background: "rgba(238,232,225,0.04)", backdropFilter: "blur(14px) saturate(1.4)", WebkitBackdropFilter: "blur(14px) saturate(1.4)", boxShadow: "inset 0 1px 0 rgba(238,232,225,0.1)", ...style }}>
      {index != null && <span style={{ fontFamily: "var(--font-mono)", opacity: 0.7 }}>{String(index).padStart(2, "0")}</span>}
      {index != null && <span aria-hidden style={{ width: "18px", height: "1px", background: "currentColor", opacity: 0.5 }} />}
      {children}
    </div>
  );
}

function Button({ variant = "primary", size = "md", children, onClick, style }: { variant?: "primary" | "secondary" | "ghost"; size?: "sm" | "md" | "lg"; children?: ReactNode; onClick?: () => void; style?: CSSProperties }) {
  const [h, setH] = useState(false);
  const sizes = { sm: "9px 18px", md: "13px 26px", lg: "15px 32px" };
  const base: CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: "10px", padding: sizes[size],
    fontFamily: "var(--font-text)", fontSize: size === "lg" ? "14px" : "13px", fontWeight: 500,
    letterSpacing: "0.01em", lineHeight: 1, borderRadius: "999px",
    cursor: "pointer", transition: "all var(--dur-base) var(--ease-standard)", whiteSpace: "nowrap",
    transform: h ? "translateY(-1px)" : "none",
  };
  const variants: Record<string, CSSProperties> = {
    primary: {
      background: h ? "#ffffff" : "var(--clear)", color: "var(--obsidian)", border: "1px solid transparent",
      boxShadow: h ? "0 6px 28px rgba(238,232,225,0.28)" : "0 2px 14px rgba(238,232,225,0.12)",
    },
    secondary: {
      background: h ? "rgba(238,232,225,0.12)" : "rgba(238,232,225,0.06)", color: "var(--clear)",
      border: "1px solid rgba(238,232,225,0.16)",
      backdropFilter: "blur(18px) saturate(1.5)", WebkitBackdropFilter: "blur(18px) saturate(1.5)",
      boxShadow: "inset 0 1px 0 rgba(238,232,225,0.14)",
    },
    ghost: { background: h ? "rgba(238,232,225,0.06)" : "transparent", color: "var(--clear)", border: "1px solid transparent" },
  };
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ ...base, ...variants[variant], ...style }}>{children}</button>
  );
}

/* ---------- Plate — material tonal ---------- */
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
function Reveal({ children, delay = 0, style, className }: { children?: ReactNode; delay?: number; style?: CSSProperties; className?: string }) {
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
    <div ref={ref} className={`cr-reveal${className ? ` ${className}` : ""}`} data-seen={seen} style={{ "--cr-delay": `${delay}ms`, ...style } as CSSProperties}>
      {children}
    </div>
  );
}

/* ---------- dados ---------- */
type Case = { id: string; cat: string; title: string; place: string; year: string; code: string; tone: "dark" | "walnut" | "navy" };

const CASES: Case[] = [
  { id: "meridian", cat: "Residencial", title: "Meridian", place: "Balneário Camboriú", year: "2026", code: "PRJ-01", tone: "navy" },
  { id: "caisnorte", cat: "Waterfront", title: "Cais Norte", place: "Itapema", year: "2025", code: "PRJ-02", tone: "walnut" },
  { id: "atelier", cat: "Hospitality", title: "Atelier House", place: "Comporta, PT", year: "2025", code: "PRJ-03", tone: "dark" },
  { id: "solar", cat: "Residencial", title: "Solar Nine", place: "Madrid, ES", year: "2024", code: "PRJ-04", tone: "walnut" },
];

/* O que fazemos + como trabalhamos, fundidos: cada disciplina carrega seu método */
const PRACTICE = [
  { n: 1, t: "Branding & Identidade", d: "Da imersão ao sistema visual — naming, tipografia e marca desenhados para o padrão do produto." },
  { n: 2, t: "Direção criativa & Narrativa", d: "O ponto de vista que posiciona o empreendimento antes dele existir, sustentado em cada peça." },
  { n: 3, t: "Arquitetura de Visualização", d: "Imagens com a contenção de uma monografia de arquitetura, dirigidas pelo mesmo olhar editorial." },
  { n: 4, t: "Imagem com IA & Lançamento", d: "Prática de imagem ágil e materiais de venda consistentes, do teaser à campanha." },
];

/* ---------- nav ---------- */
function Nav({ onEnquire, onNav }: { onEnquire: () => void; onNav: (label: string) => void }) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > 24);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`cr-nav${s ? " cr-glass" : ""}`} style={{
      position: "fixed", top: s ? "14px" : "0", left: "50%", transform: "translateX(-50%)", zIndex: 100,
      width: s ? "min(920px, calc(100% - 48px))" : "100%",
      display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center",
      padding: s ? "12px 26px" : "26px 48px",
      borderRadius: s ? "999px" : "0",
      transition: "padding var(--dur-slow) var(--ease-standard), width var(--dur-slow) var(--ease-standard), top var(--dur-slow) var(--ease-standard), border-radius var(--dur-slow) var(--ease-standard), background var(--dur-slow) var(--ease-standard)",
    }}>
      <div style={{ justifySelf: "start", gridColumn: 1 }}>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cr-logo" aria-label="Voltar ao topo">
          <Logo variant="wordmark" size={19} />
        </a>
      </div>
      <nav className="cr-nav-links" style={{ display: "flex", gap: "34px", justifySelf: "center", gridColumn: 2 }}>
        {["Estúdio", "Projetos", "Contato"].map((l) => (
          <a key={l} href="#" onClick={(e) => { e.preventDefault(); onNav(l); }} className="cr-link" style={{ fontFamily: "var(--font-text)", fontSize: "12px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--clear)", opacity: 0.85 }}>{l}</a>
        ))}
      </nav>
      <div style={{ justifySelf: "end", gridColumn: 3 }}><Button variant="secondary" size="sm" onClick={onEnquire}>Contato</Button></div>
    </header>
  );
}

/* ============================================================
   HERO — símbolo central em vidro 3D. Ao rolar, luz e reflexo
   azuis atravessam o vidro; o bloco de texto é central e contido.
   ============================================================ */
const NOISE_URI = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function HeroAurora() {
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {/* ambiente frio, bem discreto */}
      <div className="cr-ignite" style={{ position: "absolute", left: "-12%", top: "-4%", width: "80vw", height: "70vh" }}>
        <div className="cr-aurora-a" style={{ width: "100%", height: "100%", background: "radial-gradient(45% 40% at 50% 50%, rgba(150,175,235,0.08) 0%, rgba(150,175,235,0.03) 45%, transparent 70%)", filter: "blur(50px)" }} />
      </div>
      {/* feixe volumétrico — luz entrando por cima à esquerda, como por uma janela */}
      <div className="cr-ignite" style={{ position: "absolute", top: "-40vh", left: "-8vw", width: "68vw", height: "190vh", transform: "rotate(26deg)", transformOrigin: "50% 0%" }}>
        <div className="cr-aurora-b" style={{ position: "absolute", inset: 0 }}>
          {/* falloff largo — sem blur: o próprio gradiente faz a difusão */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, transparent 16%, rgba(190,208,245,0.03) 34%, rgba(226,234,252,0.075) 50%, rgba(190,208,245,0.03) 66%, transparent 84%)" }} />
          {/* núcleo do feixe */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, transparent 40%, rgba(228,236,252,0.07) 47%, rgba(240,244,254,0.13) 50%, rgba(228,236,252,0.07) 53%, transparent 60%)", filter: "blur(14px)" }} />
          {/* poeira em suspensão — ruído só dentro do feixe */}
          <div style={{ position: "absolute", inset: 0, backgroundImage: NOISE_URI, backgroundSize: "140px 140px", opacity: 0.07, maskImage: "linear-gradient(90deg, transparent 26%, rgba(0,0,0,0.7) 46%, black 50%, rgba(0,0,0,0.7) 54%, transparent 74%)", WebkitMaskImage: "linear-gradient(90deg, transparent 26%, rgba(0,0,0,0.7) 46%, black 50%, rgba(0,0,0,0.7) 54%, transparent 74%)" }} />
          {/* decaimento vertical — o feixe morre ao descer */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 30%, rgba(8,10,15,0.5) 78%, rgba(8,10,15,0.85) 100%)" }} />
        </div>
      </div>
    </div>
  );
}

function GlassMark() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reflRef = useRef<SVGLinearGradientElement>(null);
  /* motor fluido: alvos (scroll + mouse) interpolados a cada frame,
     mais uma flutuação orgânica contínua — nada trava, nada é "certinho" */
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cur = { p: 0, mx: 0, my: 0 };
    const tgt = { mx: 0, my: 0 };
    const onMouse = (e: MouseEvent) => {
      tgt.mx = e.clientX / window.innerWidth - 0.5;
      tgt.my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const pT = Math.min(1, y / (vh * 0.85));
      cur.p += (pT - cur.p) * 0.075;
      cur.mx += (tgt.mx - cur.mx) * 0.045;
      cur.my += (tgt.my - cur.my) * 0.045;
      /* flutuação — dois senos dessincronizados, como algo suspenso num fluido */
      const e1 = Math.sin((t - t0) / 2900);
      const e2 = Math.sin((t - t0) / 4700 + 1.4);
      if (tiltRef.current) {
        tiltRef.current.style.transform =
          `rotateX(${9 - cur.p * 22 + cur.my * -7 + e1 * 1.3}deg) ` +
          `rotateY(${cur.mx * 9 + e2 * 1.1}deg) ` +
          `rotateZ(${cur.p * 5 + e1 * 0.5}deg) ` +
          `scale(${1 + cur.p * 0.06}) ` +
          `translate3d(${cur.mx * 14 + e2 * 3}px, ${y * 0.08 + e1 * 5}px, 0)`;
      }
      if (wrapRef.current) wrapRef.current.style.opacity = String(Math.max(0, 1 - Math.max(0, cur.p - 0.55) * 2.2));
      if (glowRef.current) glowRef.current.style.opacity = String(0.12 + cur.p * 0.88);
      if (reflRef.current) reflRef.current.setAttribute("gradientTransform", `translate(${-0.9 + cur.p * 1.8 + cur.mx * 0.16} 0)`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMouse); };
  }, []);
  return (
    <div ref={wrapRef} aria-hidden style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", perspective: "1000px", pointerEvents: "none" }}>
      {/* luz azul atrás do vidro — cresce com o scroll */}
      <div ref={glowRef} style={{ position: "absolute", width: "min(76vw, 760px)", aspectRatio: "1", borderRadius: "50%", background: "radial-gradient(50% 50% at 50% 50%, rgba(120,165,255,0.20) 0%, rgba(120,165,255,0.07) 42%, transparent 70%)", filter: "blur(38px)", opacity: 0.12, willChange: "opacity" }} />
      <div ref={tiltRef} className="cr-ignite" style={{ width: "min(58vw, 54vh)", transformStyle: "preserve-3d", willChange: "transform" }}>
        <div style={{ position: "relative" }}>
          {/* camada estática — nunca é repintada, o navegador cacheia como textura */}
          <svg viewBox="0 0 291.51 291.51" style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}>
            <defs>
              <linearGradient id="hgFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="rgba(238,232,225,0.16)" />
                <stop offset="0.5" stopColor="rgba(150,180,245,0.06)" />
                <stop offset="1" stopColor="rgba(238,232,225,0.03)" />
              </linearGradient>
              <linearGradient id="hgEdge" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="rgba(255,255,255,0.95)" />
                <stop offset="0.4" stopColor="rgba(195,215,255,0.45)" />
                <stop offset="1" stopColor="rgba(150,185,255,0.18)" />
              </linearGradient>
              <filter id="hgNoise">
                <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <clipPath id="hgClip"><path d={MARK_PATH} /></clipPath>
            </defs>
            {/* sombra — profundidade 3D */}
            <path d={MARK_PATH} transform="translate(9,13)" fill="rgba(6,9,18,0.5)" style={{ filter: "blur(7px)" }} />
            {/* corpo de vidro */}
            <path d={MARK_PATH} fill="url(#hgFill)" stroke="url(#hgEdge)" strokeWidth="1.3" />
            {/* refração — aresta interna azul */}
            <path d={MARK_PATH} fill="none" stroke="rgba(150,185,255,0.45)" strokeWidth="0.6" transform="translate(3.4,3.4) scale(0.977)" />
            {/* ruído dentro do vidro */}
            <g clipPath="url(#hgClip)" opacity="0.1">
              <rect width="291.51" height="291.51" filter="url(#hgNoise)" />
            </g>
          </svg>
          {/* camada dinâmica — só o reflexo; SVG mínimo, sem filtros, barato de repintar */}
          <svg viewBox="0 0 291.51 291.51" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
            <defs>
              <linearGradient ref={reflRef} id="hgRefl" x1="0" y1="0" x2="1" y2="0.2" gradientTransform="translate(-0.9 0)">
                <stop offset="0.34" stopColor="rgba(150,185,255,0)" />
                <stop offset="0.5" stopColor="rgba(165,200,255,0.42)" />
                <stop offset="0.66" stopColor="rgba(150,185,255,0)" />
              </linearGradient>
            </defs>
            <path d={MARK_PATH} fill="url(#hgRefl)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Hero({ onWork, onEnquire }: { onWork: () => void; onEnquire: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null);
  useScrollFx((y, vh) => {
    const p = Math.min(1, y / vh);
    if (contentRef.current) {
      contentRef.current.style.transform = `translate3d(0, ${y * -0.16}px, 0)`;
      contentRef.current.style.opacity = String(1 - p * 1.15);
    }
  });
  return (
    <section className="cr-hero" style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 48px 80px", overflow: "hidden", background: "radial-gradient(140% 100% at 50% -10%, #10131e 0%, #0b0d13 55%, #07080c 100%)" }}>
      <HeroAurora />
      <GlassMark />
      {/* vinheta escura atrás do texto — garante leitura sobre o vidro */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(46% 38% at 50% 52%, rgba(7,8,12,0.78) 0%, rgba(7,8,12,0.42) 55%, transparent 78%)" }} />
      {/* ruído atmosférico do hero */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.045, backgroundImage: NOISE_URI, backgroundSize: "160px 160px" }} />

      <div ref={contentRef} style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0", maxWidth: "720px", willChange: "transform, opacity" }}>
        <h1 className="cr-hero-title" style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "clamp(30px,4.8vw,68px)", lineHeight: 1.04, letterSpacing: "-0.035em", color: "var(--clear)", margin: 0, whiteSpace: "nowrap", textShadow: "0 2px 40px rgba(10,12,17,0.65)" }}>
          <span className="cr-line-mask"><span className="cr-line" style={{ animationDelay: "180ms" }}>Visual Intelligence for Launches</span></span>
        </h1>

        <div className="cr-line-mask"><div className="cr-line" style={{ animationDelay: "420ms" }}>
          <p className="cr-hero-sub" style={{ fontFamily: "var(--font-text)", fontSize: "clamp(12.5px,1.5vw,15px)", lineHeight: 1.6, color: "rgba(238,232,225,0.72)", whiteSpace: "nowrap", margin: "12px 0 0" }}>
            Branding, imagem e narrativa para lançamentos imobiliários premium.
          </p>
        </div></div>

        <div className="cr-line-mask" style={{ marginTop: "22px" }}><div className="cr-line" style={{ animationDelay: "560ms", display: "flex", gap: "12px", alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
          <Button onClick={onEnquire}>Entrar em contato</Button>
          <Button variant="secondary" onClick={onWork}>Ver projetos →</Button>
        </div></div>
      </div>
    </section>
  );
}

/* ============================================================
   PRÁTICA — o que fazemos e como, numa única leitura.
   Linhas editoriais numeradas; a descrição carrega o método.
   ============================================================ */
function PracticeSection() {
  return (
    <section className="cr-section-pad" style={{ padding: "120px 48px", borderTop: "1px solid var(--border-hairline)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="cr-practice-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.4fr)", gap: "clamp(40px,6vw,100px)", alignItems: "start" }}>
          <Reveal className="cr-sticky-col" style={{ position: "sticky", top: "120px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "flex-start" }}>
            <Eyebrow index={1}>O que fazemos</Eyebrow>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(26px,2.8vw,42px)", lineHeight: 1.12, letterSpacing: "-0.02em", color: "var(--clear)", margin: 0, maxWidth: "16ch" }}>
              Um único olhar, da estratégia à imagem final.
            </h2>
            <p style={{ fontFamily: "var(--font-text)", fontSize: "14.5px", lineHeight: 1.7, color: "var(--text-on-dark-muted)", margin: 0, maxWidth: "36ch" }}>
              Não fazemos renders. Somos a mente editorial de um lançamento — o mesmo time dirige tudo, da imersão ao go-to-market.
            </p>
          </Reveal>
          <Reveal delay={140} style={{ borderTop: "1px solid var(--border-hairline)" }}>
            {PRACTICE.map((s, i) => (
              <div key={s.n} className="cr-row">
                <span className="cr-row-n">/{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="cr-row-t">{s.t}</div>
                  <p className="cr-row-d">{s.d}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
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
    const centered = (r.top + r.height / 2 - vh / 2) / vh;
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
    <section className="cr-section-pad" style={{ padding: "120px 48px", borderTop: "1px solid var(--border-hairline)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <Reveal style={{ display: "flex", flexDirection: "column", gap: "22px", alignItems: "flex-start", marginBottom: "56px" }}>
          <Eyebrow index={2}>Projetos</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(26px,2.8vw,42px)", letterSpacing: "-0.02em", color: "var(--clear)", lineHeight: 1.1, maxWidth: "20ch", margin: 0 }}>Lançamentos posicionados como arquitetura.</h2>
        </Reveal>
        <div className="cr-work-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "32px 48px" }}>
          {CASES.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 140} className="cr-work-item" style={{ marginTop: i % 2 === 1 ? "64px" : "0" }}>
            <div onClick={() => onOpen(p)} style={{ cursor: "pointer" }}
              onMouseEnter={(e) => { const img = e.currentTarget.querySelector<HTMLElement>("[data-img]"); if (img) img.style.transform = "scale(1.04)"; }}
              onMouseLeave={(e) => { const img = e.currentTarget.querySelector<HTMLElement>("[data-img]"); if (img) img.style.transform = "scale(1)"; }}>
              <ParallaxPlate tone={p.tone} code={p.code} label={p.place} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: "16px", gap: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span style={{ fontFamily: "var(--font-text)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-muted)" }}>{p.cat} · {p.place}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "22px", letterSpacing: "-0.01em", color: "var(--clear)" }}>{p.title}</span>
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-faint)" }}>{p.year}</span>
              </div>
            </div>
            </Reveal>
          ))}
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
      style: { fontFamily: "var(--font-text)", fontSize: "15px", color: "var(--clear)", background: "transparent", border: "none", borderBottom: `1px solid ${isF ? "rgba(238,232,225,0.85)" : "var(--border-strong)"}`, padding: "10px 2px", outline: "none", width: "100%", transition: "border-color var(--dur-base)", resize: "vertical" } as CSSProperties,
    };
    return (
      <label style={{ display: "flex", flexDirection: "column", gap: "8px", gridColumn: full ? "1 / -1" : "auto" }}>
        <span style={{ fontFamily: "var(--font-text)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-muted)" }}>{label}</span>
        {area ? <textarea rows={3} {...common} /> : <input type={type} {...common} />}
      </label>
    );
  };
  return (
    <section ref={formRef as RefObject<HTMLElement>} className="cr-section-pad" style={{ padding: "120px 48px", background: "var(--onyx)", borderTop: "1px solid var(--border-hairline)" }}>
      <div className="cr-contact-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.1fr)", gap: "clamp(48px,7vw,110px)", maxWidth: "1200px", margin: "0 auto", alignItems: "start" }}>
        <Reveal className="cr-sticky-col" style={{ position: "sticky", top: "120px" }}>
          <Eyebrow index={3} style={{ marginBottom: "26px" }}>Contato</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(28px,3vw,46px)", letterSpacing: "-0.02em", color: "var(--clear)", lineHeight: 1.08, margin: 0, maxWidth: "13ch" }}>Conte sobre o lançamento.</h2>
          <div style={{ marginTop: "36px", fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.12em", color: "var(--text-faint)", lineHeight: 2.2 }}>
            STUDIO@CRIANTO.CO<br />BALNEÁRIO CAMBORIÚ · BRASIL<br />ATENDIMENTO GLOBAL
          </div>
        </Reveal>
        <Reveal delay={160} style={{ width: "100%" }}>
          <div className="cr-glass" style={{ borderRadius: "24px", padding: "clamp(28px, 3.5vw, 44px)" }}>
          {sent ? (
            <div style={{ padding: "20px 0" }}>
              <Eyebrow style={{ marginBottom: "16px" }}>Recebido</Eyebrow>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "26px", color: "var(--clear)", letterSpacing: "-0.01em" }}>Obrigado. Retornamos em breve.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="cr-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "26px" }}>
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- footer — limpo, com ícones sociais ---------- */
const SOCIALS = [
  {
    name: "Instagram",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.4" />
        <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.4 8.5h4.2V23H.4V8.5zM8.6 8.5h4v2h.06c.56-1.06 1.94-2.18 4-2.18 4.27 0 5.06 2.8 5.06 6.45V23h-4.2v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.65 1.8-2.65 3.65V23H8.6V8.5z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2C6.56 2 2.1 6.44 2.1 11.9c0 1.75.46 3.45 1.34 4.96L2 22l5.28-1.38a9.93 9.93 0 0 0 4.76 1.21h.01c5.47 0 9.93-4.44 9.93-9.9A9.85 9.85 0 0 0 12.04 2zm0 18.1h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.72-8.24 8.27-8.24a8.2 8.2 0 0 1 8.25 8.23c0 4.54-3.72 8.25-8.26 8.25zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.19-.54.06-.24-.12-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.84-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer className="cr-section-pad" style={{ padding: "56px 48px", background: "var(--obsidian)", borderTop: "1px solid var(--border-hairline)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap", maxWidth: "1200px", margin: "0 auto" }}>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cr-logo" aria-label="Voltar ao topo">
          <Logo variant="wordmark" size={18} />
        </a>
        <div style={{ fontFamily: "var(--font-text)", fontSize: "12.5px", letterSpacing: "0.02em", color: "var(--text-faint)", textAlign: "center" }}>
          © 2026 CRIANTO · Visual Intelligence for Launches
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          {SOCIALS.map((s) => (
            <a key={s.name} href="#" onClick={(e) => e.preventDefault()} className="cr-social cr-glass" aria-label={s.name}>{s.icon}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ---------- detalhe (overlay) ---------- */
function Detail({ project, onClose }: { project: Case | null; onClose: () => void }) {
  if (!project) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1100, background: "var(--obsidian)", overflowY: "auto" }}>
      <div className="cr-detail-head" style={{ position: "sticky", top: 0, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 48px", background: "rgba(12,14,20,0.9)", backdropFilter: "blur(10px)", borderBottom: "1px solid var(--border-hairline)" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-muted)" }}>{project.code} · {project.cat}</span>
        <button onClick={onClose} style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "var(--font-text)", fontSize: "12px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--clear)" }}>Fechar ✕</button>
      </div>
      <div className="cr-detail-body" style={{ padding: "56px 48px 96px", maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
        <Eyebrow tone="onDark" style={{ marginBottom: "24px" }}>{project.place} · {project.year}</Eyebrow>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(36px,5vw,68px)", letterSpacing: "-0.025em", color: "var(--clear)", lineHeight: 1.0, margin: 0 }}>{project.title}</h1>
        <p style={{ fontFamily: "var(--font-text)", fontSize: "16px", lineHeight: 1.65, color: "var(--text-on-dark-muted)", maxWidth: "52ch", margin: "26px auto 0" }}>Identidade completa de lançamento — naming, sistema de marca e uma série de imagens que posicionaram o empreendimento antes da obra.</p>
        <div style={{ marginTop: "48px" }}><Plate ratio="16 / 9" tone={project.tone} code="PLATE 01" label={project.title} /></div>
        <div className="cr-detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", marginTop: "32px" }}>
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
  const practiceRef = useRef<HTMLDivElement>(null);
  const to = (r: RefObject<HTMLElement | null>) => r.current && window.scrollTo({ top: r.current.offsetTop - 72, behavior: "smooth" });
  const onNav = (label: string) => {
    if (label === "Estúdio") to(practiceRef);
    else if (label === "Projetos") to(workRef);
    else to(formRef);
  };
  return (
    <div className="crianto-dark" style={{ background: "var(--surface-page)" }}>
      <Nav onEnquire={() => to(formRef)} onNav={onNav} />
      <Hero onWork={() => to(workRef)} onEnquire={() => to(formRef)} />
      <div ref={practiceRef}><PracticeSection /></div>
      <div ref={workRef}><Work onOpen={setProject} /></div>
      <Contact formRef={formRef} />
      <Footer />
      <Detail project={project} onClose={() => setProject(null)} />
      <div className="cr-grain" aria-hidden />
    </div>
  );
}
