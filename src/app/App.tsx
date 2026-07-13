import { useState, useEffect, useRef } from "react";
import {
  Github,
  Twitter,
  Linkedin,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Send,
  Zap,
} from "lucide-react";

// ─── Omnitrix SVG symbol ──────────────────────────────────────────────────────
function OmnitrixSymbol({
  size = 48,
  glowing = false,
  className = "",
}: {
  size?: number;
  glowing?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={
        glowing
          ? {
              filter:
                "drop-shadow(0 0 8px #00cc44) drop-shadow(0 0 22px #00cc4455)",
            }
          : {}
      }
    >
      <circle cx="50" cy="50" r="48" fill="#00cc44" />
      <circle cx="50" cy="50" r="40" fill="#030805" />
      <polygon
        points="28,22 72,22 58,50 72,78 28,78 42,50"
        fill="#00cc44"
      />
    </svg>
  );
}

// ─── Hex grid backdrop ────────────────────────────────────────────────────────
function HexGrid({ opacity = 0.07 }: { opacity?: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id="hex"
          x="0"
          y="0"
          width="56"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <polygon
            points="28,2 52,15 52,33 28,46 4,33 4,15"
            fill="none"
            stroke="#00cc44"
            strokeWidth="0.8"
          />
          <polygon
            points="56,26 80,39 80,57 56,70 32,57 32,39"
            fill="none"
            stroke="#00cc44"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hex)" />
    </svg>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────
function AlienTag({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 mb-4">
      <OmnitrixSymbol size={16} />
      <span
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "0.7rem",
          color: "#00cc44",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        {children}
      </span>
    </div>
  );
}

// ─── Scroll-reveal wrapper ────────────────────────────────────────────────────
function useInView(ref: React.RefObject<Element>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0)"
          : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  "Profile",
  "Powers",
  "Missions",
  "Timeline",
  "Transmit",
];

const ROLES = [
  "Full-Stack Developer",
  "Open Source Contributor",
  "UI/UX Enthusiast",
  "Creative Technologist",
];

const ALIEN_FORMS = [
  {
    name: "HEATBLAST",
    power: "React + Next.js",
    category: "Frontend",
    color: "#ff4500",
  },
  {
    name: "FOUR ARMS",
    power: "Node.js + Go",
    category: "Backend",
    color: "#cc4400",
  },
  {
    name: "XLR8",
    power: "TypeScript",
    category: "Core",
    color: "#00aaff",
  },
  {
    name: "DIAMONDHEAD",
    power: "PostgreSQL + Redis",
    category: "Data",
    color: "#44ddff",
  },
  {
    name: "GHOSTFREAK",
    power: "Docker + K8s",
    category: "DevOps",
    color: "#9966ff",
  },
  {
    name: "UPGRADE",
    power: "AWS + Terraform",
    category: "Cloud",
    color: "#00cc44",
  },
  {
    name: "WILDMUTT",
    power: "Figma + Three.js",
    category: "Design",
    color: "#ff9900",
  },
  {
    name: "GREY MATTER",
    power: "GraphQL + tRPC",
    category: "API",
    color: "#88ddaa",
  },
];

const MISSIONS = [
  {
    id: "XENE-01",
    name: "Luminary OS",
    threat: "Design System",
    briefing:
      "Component library for dark-first interfaces. 140+ components, full a11y audit, 2.3k weekly npm downloads.",
    tech: ["React", "TypeScript", "Storybook"],
    status: "COMPLETE",
    year: "2024",
  },
  {
    id: "XENE-02",
    name: "Void Analytics",
    threat: "SaaS Platform",
    briefing:
      "Real-time event tracking pipeline processing 4M+ events/day. Custom query builder and live alert dashboards.",
    tech: ["Next.js", "Go", "ClickHouse"],
    status: "COMPLETE",
    year: "2024",
  },
  {
    id: "XENE-03",
    name: "Meridian CLI",
    threat: "Developer Tool",
    briefing:
      "Terminal-native project scaffolder with plugin architecture. 18 frameworks, interactive prompts, custom templates.",
    tech: ["Node.js", "Ink", "TypeScript"],
    status: "COMPLETE",
    year: "2023",
  },
  {
    id: "XENE-04",
    name: "Prism Auth",
    threat: "Open Source",
    briefing:
      "Headless authentication for React. OAuth2, passkeys, magic links — composable API, zero UI opinions.",
    tech: ["React", "TypeScript", "OAuth2"],
    status: "OPEN SOURCE",
    year: "2023",
  },
];

const TIMELINE = [
  {
    company: "Vercel",
    role: "Senior Frontend Engineer",
    period: "2023 — PRESENT",
    desc: "Core contributor to the dashboard and edge monitoring UI. Led perf initiative cutting P95 LCP by 38%.",
  },
  {
    company: "Linear",
    role: "Full-Stack Engineer",
    period: "2021 — 2023",
    desc: "Built real-time collaboration for 50k+ teams. Owned search infrastructure and keyboard-first nav system.",
  },
  {
    company: "Stripe",
    role: "Frontend Developer",
    period: "2019 — 2021",
    desc: "Shipped the Radar fraud dashboard and no-code payment link builder used by 200k+ merchants.",
  },
];

// ─── NavBar ───────────────────────────────────────────────────────────────────
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (label: string) => {
    const map: Record<string, string> = {
      Profile: "profile",
      Powers: "powers",
      Missions: "missions",
      Timeline: "xp-timeline",
      Transmit: "transmit",
    };
    document
      .getElementById(map[label])
      ?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(3,8,5,0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(0,204,68,0.2)"
            : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <OmnitrixSymbol size={28} glowing />
            <span
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 900,
                fontSize: "0.85rem",
                color: "#00cc44",
                letterSpacing: "0.1em",
              }}
            >
              OMNI
              <span style={{ color: "#d4ffdd" }}>FOLIO</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: "0.65rem",
                  color: "#4a7a58",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((
                    e.currentTarget as HTMLButtonElement
                  ).style.color = "#00cc44")
                }
                onMouseLeave={(e) =>
                  ((
                    e.currentTarget as HTMLButtonElement
                  ).style.color = "#4a7a58")
                }
              >
                {link}
              </button>
            ))}
          </div>

          <button
            className="hidden md:flex items-center gap-2 px-4 py-2 transition-all duration-200"
            onClick={() =>
              document
                .getElementById("transmit")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            style={{
              border: "1px solid #00cc44",
              color: "#00cc44",
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.1em",
              fontWeight: 700,
            }}
            onMouseEnter={(e) => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.background = "#00cc44";
              b.style.color = "#030805";
              b.style.boxShadow = "0 0 20px rgba(0,204,68,0.4)";
            }}
            onMouseLeave={(e) => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.background = "transparent";
              b.style.color = "#00cc44";
              b.style.boxShadow = "none";
            }}
          >
            ▶ HIRE HERO
          </button>

          <button
            className="md:hidden"
            style={{ color: "#00cc44" }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col pt-20 px-6 gap-6"
          style={{ background: "rgba(3,8,5,0.98)" }}
        >
          <HexGrid opacity={0.05} />
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 800,
                fontSize: "1.5rem",
                color: "#d4ffdd",
              }}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [omniActive, setOmniActive] = useState(false);

  useEffect(() => {
    const target = ROLES[roleIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < target.length) {
      t = setTimeout(
        () =>
          setDisplayed(target.slice(0, displayed.length + 1)),
        65,
      );
    } else if (
      !deleting &&
      displayed.length === target.length
    ) {
      t = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      t = setTimeout(
        () => setDisplayed(displayed.slice(0, -1)),
        32,
      );
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIdx]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
      style={{ background: "#030805" }}
    >
      <HexGrid opacity={0.08} />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,204,68,0.07) 0%, transparent 65%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto w-full pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Left copy */}
        <div>
          <div
            className="mb-6 inline-flex items-center gap-2 px-3 py-1"
            style={{
              border: "1px solid rgba(0,204,68,0.3)",
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "0.65rem",
              color: "#00cc44",
              letterSpacing: "0.12em",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "#00cc44" }}
            />
            OMNITRIX ONLINE — HERO MODE ACTIVE
          </div>

          <h1
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.8rem, 8vw, 6rem)",
              color: "#d4ffdd",
              lineHeight: 0.95,
              marginBottom: "1rem",
            }}
          >
            ALEX
            <br />
            <span
              style={{
                color: "#00cc44",
                textShadow: "0 0 30px rgba(0,204,68,0.45)",
              }}
            >
              CHEN.
            </span>
          </h1>

          <div
            className="mb-6 flex items-center gap-2"
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "clamp(0.8rem, 2vw, 1rem)",
            }}
          >
            <span style={{ color: "#00cc44" }}>&gt;</span>
            <span style={{ color: "#d4ffdd" }}>
              {displayed}
            </span>
            <span
              className="inline-block w-0.5 h-4 animate-pulse"
              style={{ background: "#00cc44" }}
            />
          </div>

          <p
            className="mb-8 max-w-md"
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "#4a7a58",
              fontWeight: 300,
              fontSize: "1rem",
              lineHeight: 1.8,
            }}
          >
            Like the Omnitrix unlocks 10 alien forms, I bring a
            full spectrum of skills to every mission. 6 years
            crafting fast, accessible, and beautifully
            engineered software.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() =>
                document
                  .getElementById("missions")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-2 px-6 py-3 font-bold transition-all duration-200"
              style={{
                background: "#00cc44",
                color: "#030805",
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.08em",
                boxShadow: "0 0 20px rgba(0,204,68,0.3)",
              }}
              onMouseEnter={(e) =>
                ((
                  e.currentTarget as HTMLButtonElement
                ).style.boxShadow =
                  "0 0 35px rgba(0,204,68,0.6)")
              }
              onMouseLeave={(e) =>
                ((
                  e.currentTarget as HTMLButtonElement
                ).style.boxShadow =
                  "0 0 20px rgba(0,204,68,0.3)")
              }
            >
              <Zap size={14} /> VIEW MISSIONS
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("transmit")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-2 px-6 py-3 transition-all duration-200"
              style={{
                border: "1px solid rgba(0,204,68,0.3)",
                color: "#d4ffdd",
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.08em",
              }}
              onMouseEnter={(e) =>
                ((
                  e.currentTarget as HTMLButtonElement
                ).style.borderColor = "#00cc44")
              }
              onMouseLeave={(e) =>
                ((
                  e.currentTarget as HTMLButtonElement
                ).style.borderColor = "rgba(0,204,68,0.3)")
              }
            >
              TRANSMIT SIGNAL
            </button>
          </div>
        </div>

        {/* Right — interactive Omnitrix dial */}
        <div className="flex flex-col items-center gap-6">
          <div
            className="relative flex items-center justify-center cursor-pointer select-none"
            style={{ width: 220, height: 220 }}
            onClick={() => setOmniActive((a) => !a)}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                border: "1px solid rgba(0,204,68,0.2)",
                animation: "spin 12s linear infinite",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                inset: 14,
                border: "1px dashed rgba(0,204,68,0.15)",
                animation: "spin 8s linear infinite reverse",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                inset: 30,
                border: "1px solid rgba(0,204,68,0.25)",
                animation: "spin 5s linear infinite",
              }}
            />
            <OmnitrixSymbol size={110} glowing={omniActive} />
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap"
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "0.52rem",
                color: "#00cc44",
                letterSpacing: "0.2em",
                opacity: 0.65,
              }}
            >
              {omniActive
                ? "■ TRANSFORMED"
                : "▶ TAP TO ACTIVATE"}
            </div>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-px w-full max-w-xs"
            style={{ background: "rgba(0,204,68,0.1)" }}
          >
            {[
              { v: "6+", l: "YRS EXP" },
              { v: "40+", l: "PROJECTS" },
              { v: "12K+", l: "GH STARS" },
            ].map((s) => (
              <div
                key={s.l}
                className="flex flex-col items-center gap-1 py-4"
                style={{ background: "#030805" }}
              >
                <span
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: 900,
                    fontSize: "1.4rem",
                    color: "#00cc44",
                  }}
                >
                  {s.v}
                </span>
                <span
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: "0.52rem",
                    color: "#4a7a58",
                    letterSpacing: "0.12em",
                  }}
                >
                  {s.l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
        <ChevronDown size={16} style={{ color: "#00cc44" }} />
      </div>
    </section>
  );
}

// ─── Profile ──────────────────────────────────────────────────────────────────
function Profile() {
  return (
    <section
      id="profile"
      className="py-24 px-6 relative overflow-hidden"
      style={{
        background: "#030805",
        borderTop: "1px solid rgba(0,204,68,0.1)",
      }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <AlienTag>Hero Profile / DNA Scan</AlienTag>
          <h2
            className="mb-6"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#d4ffdd",
              lineHeight: 1.1,
            }}
          >
            ALIEN X<br />
            <span style={{ color: "#00cc44" }}>
              CLASSIFIED.
            </span>
          </h2>
          <p
            className="mb-4"
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "#4a7a58",
              fontWeight: 300,
              fontSize: "1rem",
              lineHeight: 1.8,
            }}
          >
            Software engineer based in San Francisco. Like Ben
            Tennyson with the Omnitrix, I transform into
            whatever the mission needs — frontend architect,
            backend engineer, DevOps specialist, or product
            thinker.
          </p>
          <p
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "#4a7a58",
              fontWeight: 300,
              fontSize: "1rem",
              lineHeight: 1.8,
            }}
          >
            I care about craft at the atomic level — accessible
            components, sub-100ms interactions, and codebases
            that don&apos;t make the next engineer cry.
          </p>

          <div className="mt-8 flex flex-col gap-2">
            {[
              {
                label: "SPECIES",
                value: "Full-Stack Developer",
              },
              {
                label: "HOME PLANET",
                value: "San Francisco, CA",
              },
              { label: "THREAT LEVEL", value: "Senior / IC5" },
              { label: "ACTIVE SINCE", value: "2019" },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 py-2"
                style={{
                  borderBottom: "1px solid rgba(0,204,68,0.1)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: "0.62rem",
                    color: "#00cc44",
                    letterSpacing: "0.12em",
                    minWidth: 110,
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: "'Exo 2', sans-serif",
                    fontSize: "0.9rem",
                    color: "#d4ffdd",
                    fontWeight: 500,
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div
            className="relative"
            style={{ aspectRatio: "1" }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: "rgba(0,204,68,0.04)",
                border: "1px solid rgba(0,204,68,0.15)",
                clipPath:
                  "polygon(8% 0%,100% 0%,100% 92%,92% 100%,0% 100%,0% 8%)",
              }}
            />
            <img
              src="https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=600&h=600&fit=crop&auto=format"
              alt="Developer at work"
              className="w-full h-full object-cover opacity-60"
              style={{
                clipPath:
                  "polygon(8% 0%,100% 0%,100% 92%,92% 100%,0% 100%,0% 8%)",
                mixBlendMode: "luminosity",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, transparent 40%, rgba(0,204,68,0.12) 100%)",
                clipPath:
                  "polygon(8% 0%,100% 0%,100% 92%,92% 100%,0% 100%,0% 8%)",
              }}
            />
            {[
              "top-0 left-0",
              "top-0 right-0",
              "bottom-0 left-0",
              "bottom-0 right-0",
            ].map((pos, i) => (
              <div
                key={i}
                className={`absolute ${pos} w-4 h-4`}
                style={{
                  border: "2px solid #00cc44",
                  opacity: 0.6,
                }}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Powers ───────────────────────────────────────────────────────────────────
function Powers() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      id="powers"
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: "#06120a" }}
    >
      <HexGrid opacity={0.06} />
      <div className="relative max-w-6xl mx-auto">
        <FadeIn>
          <AlienTag>Alien Forms / Ability Index</AlienTag>
          <h2
            className="mb-14"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#d4ffdd",
              lineHeight: 1.1,
            }}
          >
            10 ALIEN
            <br />
            <span style={{ color: "#00cc44" }}>FORMS.</span>
          </h2>
        </FadeIn>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ background: "rgba(0,204,68,0.08)" }}
        >
          {ALIEN_FORMS.map((alien, i) => (
            <FadeIn key={alien.name} delay={i * 50}>
              <div
                className="p-5 flex flex-col gap-3 cursor-pointer transition-all duration-200"
                style={{
                  background:
                    active === alien.name
                      ? "rgba(0,204,68,0.05)"
                      : "#06120a",
                  borderBottom:
                    active === alien.name
                      ? `2px solid ${alien.color}`
                      : "2px solid transparent",
                }}
                onMouseEnter={() => setActive(alien.name)}
                onMouseLeave={() => setActive(null)}
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      fontFamily:
                        "'Share Tech Mono', monospace",
                      fontSize: "0.58rem",
                      color: alien.color,
                      letterSpacing: "0.1em",
                      opacity: 0.75,
                    }}
                  >
                    {alien.category}
                  </span>
                  <OmnitrixSymbol size={14} />
                </div>
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: 800,
                    fontSize: "0.72rem",
                    color:
                      active === alien.name
                        ? alien.color
                        : "#d4ffdd",
                    letterSpacing: "0.05em",
                    transition: "color 0.2s",
                  }}
                >
                  {alien.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Exo 2', sans-serif",
                    fontSize: "0.85rem",
                    color: "#4a7a58",
                  }}
                >
                  {alien.power}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Missions ─────────────────────────────────────────────────────────────────
function Missions() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      id="missions"
      className="py-24 px-6"
      style={{ background: "#030805" }}
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <AlienTag>
            Mission Log / Completed Operations
          </AlienTag>
          <h2
            className="mb-14"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#d4ffdd",
              lineHeight: 1.1,
            }}
          >
            SELECTED
            <br />
            <span style={{ color: "#00cc44" }}>MISSIONS.</span>
          </h2>
        </FadeIn>

        <div
          className="flex flex-col gap-px"
          style={{ background: "rgba(0,204,68,0.08)" }}
        >
          {MISSIONS.map((m, i) => (
            <FadeIn key={m.id} delay={i * 60}>
              <div
                className="grid md:grid-cols-12 gap-4 p-6 transition-all duration-200 cursor-pointer"
                style={{
                  background:
                    hovered === m.id
                      ? "rgba(0,204,68,0.04)"
                      : "#030805",
                  borderLeft:
                    hovered === m.id
                      ? "3px solid #00cc44"
                      : "3px solid transparent",
                }}
                onMouseEnter={() => setHovered(m.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="md:col-span-1 flex items-start pt-1">
                  <span
                    style={{
                      fontFamily:
                        "'Share Tech Mono', monospace",
                      fontSize: "0.58rem",
                      color:
                        hovered === m.id
                          ? "#00cc44"
                          : "#1a3d22",
                      transition: "color 0.2s",
                    }}
                  >
                    {m.id}
                  </span>
                </div>

                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontWeight: 800,
                        fontSize: "1rem",
                        color:
                          hovered === m.id
                            ? "#00cc44"
                            : "#d4ffdd",
                        transition: "color 0.2s",
                      }}
                    >
                      {m.name}
                    </h3>
                    <span
                      className="px-2 py-0.5"
                      style={{
                        fontFamily:
                          "'Share Tech Mono', monospace",
                        fontSize: "0.55rem",
                        color: "#4a7a58",
                        border: "1px solid rgba(0,204,68,0.15)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {m.threat}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Exo 2', sans-serif",
                      color: "#4a7a58",
                      fontWeight: 300,
                      fontSize: "0.88rem",
                      lineHeight: 1.7,
                    }}
                  >
                    {m.briefing}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {m.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5"
                        style={{
                          fontFamily:
                            "'Share Tech Mono', monospace",
                          fontSize: "0.58rem",
                          background: "rgba(0,204,68,0.08)",
                          color: "#00cc44",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-3 flex md:flex-col items-start md:items-end justify-between gap-3">
                  <span
                    className="px-2 py-1"
                    style={{
                      fontFamily:
                        "'Share Tech Mono', monospace",
                      fontSize: "0.55rem",
                      color:
                        m.status === "COMPLETE"
                          ? "#00cc44"
                          : "#ff6b00",
                      border: `1px solid ${m.status === "COMPLETE" ? "rgba(0,204,68,0.3)" : "rgba(255,107,0,0.3)"}`,
                      letterSpacing: "0.1em",
                    }}
                  >
                    ■ {m.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        fontFamily:
                          "'Share Tech Mono', monospace",
                        fontSize: "0.58rem",
                        color: "#1a3d22",
                      }}
                    >
                      {m.year}
                    </span>
                    <ExternalLink
                      size={11}
                      style={{
                        color:
                          hovered === m.id
                            ? "#00cc44"
                            : "#1a3d22",
                        transition: "color 0.2s",
                      }}
                    />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Timeline ─────────────────────────────────────────────────────────────────
function XpTimeline() {
  return (
    <section
      id="xp-timeline"
      className="py-24 px-6 relative"
      style={{ background: "#06120a" }}
    >
      <HexGrid opacity={0.05} />
      <div className="relative max-w-6xl mx-auto">
        <FadeIn>
          <AlienTag>Omnitrix Timeline / Battle Record</AlienTag>
          <h2
            className="mb-14"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#d4ffdd",
              lineHeight: 1.1,
            }}
          >
            WHERE I&apos;VE
            <br />
            <span style={{ color: "#00cc44" }}>FOUGHT.</span>
          </h2>
        </FadeIn>

        <div className="relative flex flex-col">
          <div
            className="absolute left-0 top-2 bottom-2 w-px hidden md:block"
            style={{
              background:
                "linear-gradient(180deg, #00cc44, rgba(0,204,68,0.05))",
            }}
          />

          {TIMELINE.map((exp, i) => (
            <FadeIn key={exp.company} delay={i * 100}>
              <div className="md:pl-10 pb-10 relative">
                <div
                  className="absolute left-0 top-2 w-2.5 h-2.5 rounded-full hidden md:block -translate-x-1"
                  style={{
                    background: "#00cc44",
                    boxShadow: "0 0 12px rgba(0,204,68,0.6)",
                  }}
                />
                <div
                  className="p-6 transition-all duration-200"
                  style={{
                    border: "1px solid rgba(0,204,68,0.1)",
                  }}
                  onMouseEnter={(e) =>
                    ((
                      e.currentTarget as HTMLDivElement
                    ).style.borderColor = "rgba(0,204,68,0.3)")
                  }
                  onMouseLeave={(e) =>
                    ((
                      e.currentTarget as HTMLDivElement
                    ).style.borderColor = "rgba(0,204,68,0.1)")
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div>
                      <span
                        style={{
                          fontFamily: "'Orbitron', sans-serif",
                          fontWeight: 800,
                          fontSize: "1rem",
                          color: "#00cc44",
                        }}
                      >
                        {exp.company}
                      </span>
                      <span
                        className="ml-3"
                        style={{
                          fontFamily: "'Exo 2', sans-serif",
                          fontWeight: 500,
                          color: "#d4ffdd",
                          fontSize: "0.9rem",
                        }}
                      >
                        — {exp.role}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily:
                          "'Share Tech Mono', monospace",
                        fontSize: "0.62rem",
                        color: "#4a7a58",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Exo 2', sans-serif",
                      color: "#4a7a58",
                      fontWeight: 300,
                      fontSize: "0.9rem",
                      lineHeight: 1.7,
                    }}
                  >
                    {exp.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Transmit (Contact) ───────────────────────────────────────────────────────
function Transmit() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  const iStyle: React.CSSProperties = {
    background: "transparent",
    border: "1px solid rgba(0,204,68,0.2)",
    color: "#d4ffdd",
    fontFamily: "'Exo 2', sans-serif",
    fontSize: "0.9rem",
    outline: "none",
    width: "100%",
    padding: "12px 14px",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="transmit"
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: "#030805" }}
    >
      <HexGrid opacity={0.06} />
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        <FadeIn>
          <AlienTag>
            Signal Transmission / Open Channel
          </AlienTag>
          <h2
            className="mb-6"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#d4ffdd",
              lineHeight: 1.1,
            }}
          >
            INITIATE
            <br />
            <span style={{ color: "#00cc44" }}>CONTACT.</span>
          </h2>
          <p
            className="mb-8"
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "#4a7a58",
              fontWeight: 300,
              fontSize: "1rem",
              lineHeight: 1.8,
            }}
          >
            Open to full-time missions, freelance contracts, and
            interesting collaborations. Signal response time:
            &lt;24 hours.
          </p>

          <a
            href="mailto:alex@chen.dev"
            className="block mb-8 transition-all duration-200"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
              color: "#00cc44",
              fontSize: "1rem",
              letterSpacing: "0.05em",
              textShadow: "0 0 20px rgba(0,204,68,0.35)",
            }}
            onMouseEnter={(e) =>
              ((
                e.currentTarget as HTMLAnchorElement
              ).style.textShadow =
                "0 0 30px rgba(0,204,68,0.7)")
            }
            onMouseLeave={(e) =>
              ((
                e.currentTarget as HTMLAnchorElement
              ).style.textShadow =
                "0 0 20px rgba(0,204,68,0.35)")
            }
          >
            alex@chen.dev ↗
          </a>

          <div className="flex gap-3">
            {[Github, Twitter, Linkedin].map((Icon, i) => (
              <button
                key={i}
                className="flex items-center justify-center w-10 h-10 transition-all duration-200"
                style={{
                  border: "1px solid rgba(0,204,68,0.2)",
                  color: "#4a7a58",
                }}
                onMouseEnter={(e) => {
                  const b =
                    e.currentTarget as HTMLButtonElement;
                  b.style.borderColor = "#00cc44";
                  b.style.color = "#00cc44";
                  b.style.boxShadow =
                    "0 0 12px rgba(0,204,68,0.3)";
                }}
                onMouseLeave={(e) => {
                  const b =
                    e.currentTarget as HTMLButtonElement;
                  b.style.borderColor = "rgba(0,204,68,0.2)";
                  b.style.color = "#4a7a58";
                  b.style.boxShadow = "none";
                }}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          {sent ? (
            <div
              className="flex flex-col items-center justify-center h-full gap-4 py-16"
              style={{ border: "1px solid rgba(0,204,68,0.2)" }}
            >
              <OmnitrixSymbol size={56} glowing />
              <p
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontWeight: 700,
                  color: "#00cc44",
                  fontSize: "0.85rem",
                  letterSpacing: "0.1em",
                  textShadow: "0 0 20px rgba(0,204,68,0.5)",
                }}
              >
                SIGNAL RECEIVED
              </p>
              <p
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: "0.65rem",
                  color: "#4a7a58",
                }}
              >
                Expect a response in &lt;24h
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              {[
                {
                  name: "name",
                  placeholder: "Hero name / Handle",
                  type: "text",
                },
                {
                  name: "email",
                  placeholder: "Comm frequency (email)",
                  type: "email",
                },
              ].map((f) => (
                <input
                  key={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  required
                  value={form[f.name as keyof typeof form]}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      [f.name]: e.target.value,
                    }))
                  }
                  style={iStyle}
                  onFocus={(e) =>
                    ((
                      e.target as HTMLInputElement
                    ).style.borderColor = "rgba(0,204,68,0.6)")
                  }
                  onBlur={(e) =>
                    ((
                      e.target as HTMLInputElement
                    ).style.borderColor = "rgba(0,204,68,0.2)")
                  }
                />
              ))}
              <textarea
                placeholder="Mission briefing..."
                required
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    message: e.target.value,
                  }))
                }
                style={{ ...iStyle, resize: "none" }}
                onFocus={(e) =>
                  ((
                    e.target as HTMLTextAreaElement
                  ).style.borderColor = "rgba(0,204,68,0.6)")
                }
                onBlur={(e) =>
                  ((
                    e.target as HTMLTextAreaElement
                  ).style.borderColor = "rgba(0,204,68,0.2)")
                }
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-2 py-3 font-bold transition-all duration-200"
                style={{
                  background: "#00cc44",
                  color: "#030805",
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  fontWeight: 800,
                  boxShadow: "0 0 20px rgba(0,204,68,0.25)",
                }}
                onMouseEnter={(e) =>
                  ((
                    e.currentTarget as HTMLButtonElement
                  ).style.boxShadow =
                    "0 0 35px rgba(0,204,68,0.5)")
                }
                onMouseLeave={(e) =>
                  ((
                    e.currentTarget as HTMLButtonElement
                  ).style.boxShadow =
                    "0 0 20px rgba(0,204,68,0.25)")
                }
              >
                <Send size={14} /> TRANSMIT
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      className="px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
      style={{
        borderTop: "1px solid rgba(0,204,68,0.1)",
        background: "#030805",
      }}
    >
      <div className="flex items-center gap-2">
        <OmnitrixSymbol size={18} />
        <span
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "0.6rem",
            color: "#1a3d22",
            letterSpacing: "0.12em",
          }}
        >
          © 2026 ALEX CHEN — OMNIFOLIO v10.0
        </span>
      </div>
      <span
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "0.6rem",
          color: "#00cc44",
          letterSpacing: "0.15em",
        }}
      >
        IT&apos;S HERO TIME
      </span>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div
      style={{
        background: "#030805",
        overflowX: "hidden",
        scrollbarWidth: "none",
      }}
    >
      <style>{`
        ::-webkit-scrollbar { display: none; }
        ::selection { background: rgba(0,204,68,0.25); color: #d4ffdd; }
        * { scroll-behavior: smooth; }
        input::placeholder, textarea::placeholder { color: #2a4a32; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
      <NavBar />
      <Hero />
      <Profile />
      <Powers />
      <Missions />
      <XpTimeline />
      <Transmit />
      <Footer />
    </div>
  );
}