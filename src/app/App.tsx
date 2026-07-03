import { useState, useEffect, useRef, useCallback } from "react";
import {
  Shield, Lock, Eye, EyeOff, RefreshCw, Activity, CheckCircle,
  Users, Cpu, Globe, Menu, X, BarChart2, FileText, AlertCircle,
  ArrowRight, Zap, ChevronRight, LayoutDashboard, Search,
  Bell, Settings, Code2, ShoppingBag, GitBranch, Building2,
  Upload, Play, Download, Share2, TrendingUp, TrendingDown,
  Filter, Plus, Network, Database, Terminal, Package, Star,
  Clock, AlertTriangle, XCircle, MoreHorizontal, CheckSquare,
  Server, Info, LogOut, User, Layers, Key, ChevronDown,
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, AreaChart, Area,
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────

type RootPage = "landing" | "login" | "app";
type AppSection =
  | "dashboard" | "ai-scanner" | "multi-agent" | "ai-firewall"
  | "threat-intel" | "governance" | "explainability" | "compliance"
  | "reports" | "organizations" | "api-center" | "marketplace" | "settings";

// ─── Data ─────────────────────────────────────────────────────────────────────

const requestsData = [
  { t: "Mon", requests: 8420, blocked: 234, allowed: 8186 },
  { t: "Tue", requests: 12380, blocked: 456, allowed: 11924 },
  { t: "Wed", requests: 9870, blocked: 312, allowed: 9558 },
  { t: "Thu", requests: 15670, blocked: 678, allowed: 14992 },
  { t: "Fri", requests: 13240, blocked: 521, allowed: 12719 },
  { t: "Sat", requests: 7890, blocked: 189, allowed: 7701 },
  { t: "Sun", requests: 11340, blocked: 398, allowed: 10942 },
];
const threatBarData = [
  { name: "Prompt Inject", count: 4521 },
  { name: "Jailbreak", count: 2341 },
  { name: "Data Leak", count: 1876 },
  { name: "Hallucination", count: 934 },
  { name: "Bias", count: 567 },
  { name: "Policy Viol.", count: 234 },
];
const complianceRadarData = [
  { subject: "EU AI Act", score: 94 },
  { subject: "NIST RMF", score: 88 },
  { subject: "ISO 42001", score: 91 },
  { subject: "GDPR", score: 97 },
  { subject: "HIPAA", score: 85 },
  { subject: "SOC 2", score: 99 },
];
const ACTIVITY = [
  { time: "12:04:32", type: "threat", msg: "Prompt injection blocked — GPT-4o API endpoint", org: "DoD Agency" },
  { time: "12:03:18", type: "success", msg: "EU AI Act compliance passed — Model v2.4.1", org: "Deutsche Bank" },
  { time: "12:02:55", type: "alert", msg: "Hallucination detected in medical diagnosis AI", org: "Mayo Clinic" },
  { time: "12:01:43", type: "info", msg: "New org onboarded — 47 AI models registered", org: "NHS England" },
  { time: "12:00:12", type: "threat", msg: "Jailbreak attempt neutralized — Claude API", org: "GCHQ" },
  { time: "11:59:07", type: "success", msg: "Model audit complete — 0 violations", org: "JPMorgan Chase" },
  { time: "11:58:44", type: "alert", msg: "PII leakage risk — high severity", org: "Pfizer AI Labs" },
];
const COMPLIANCE_FRAMEWORKS = [
  { name: "EU AI Act", score: 94, color: "#1563F5", missing: 3 },
  { name: "ISO/IEC 42001", score: 91, color: "#00D4FF", missing: 5 },
  { name: "NIST AI RMF", score: 88, color: "#A78BFA", missing: 7 },
  { name: "GDPR", score: 97, color: "#22C55E", missing: 1 },
  { name: "HIPAA", score: 85, color: "#F59E0B", missing: 9 },
  { name: "SOC 2", score: 99, color: "#22C55E", missing: 0 },
  { name: "ISO 27001", score: 92, color: "#00D4FF", missing: 4 },
];
const AGENTS = [
  { id: "security", name: "Security Agent", icon: Shield, color: "#EF4444", desc: "Scanning for injection vectors and adversarial inputs" },
  { id: "privacy", name: "Privacy Agent", icon: Lock, color: "#A78BFA", desc: "Checking PII exposure and data leakage patterns" },
  { id: "hallucination", name: "Hallucination Agent", icon: Zap, color: "#F59E0B", desc: "Validating factual accuracy and confidence bounds" },
  { id: "bias", name: "Bias Agent", icon: Filter, color: "#22C55E", desc: "Detecting demographic and statistical bias signals" },
  { id: "compliance", name: "Compliance Agent", icon: CheckSquare, color: "#00D4FF", desc: "Verifying regulatory framework adherence" },
  { id: "ethics", name: "Ethics Agent", icon: Star, color: "#A78BFA", desc: "Evaluating ethical implications and fairness" },
  { id: "explainability", name: "Explainability Agent", icon: GitBranch, color: "#1563F5", desc: "Mapping decision reasoning and evidence chains" },
  { id: "decision", name: "Decision Agent", icon: Network, color: "#22C55E", desc: "Synthesizing final risk assessment score" },
];
const MARKETPLACE_ITEMS = [
  { name: "ThreatShield Pro", type: "Security Plugin", author: "CyberSentinel Inc.", stars: 4.9, installs: "12.4K", badge: "VERIFIED", color: "#EF4444" },
  { name: "PrivacyGuard AI", type: "Privacy Extension", author: "DataVault Labs", stars: 4.8, installs: "9.1K", badge: "FedRAMP", color: "#A78BFA" },
  { name: "HalluciCheck", type: "Accuracy Monitor", author: "TruthLayer", stars: 4.7, installs: "7.8K", badge: "VERIFIED", color: "#F59E0B" },
  { name: "BiasDetector X", type: "Fairness Plugin", author: "EqualAI Corp", stars: 4.6, installs: "6.2K", badge: "NEW", color: "#22C55E" },
  { name: "ComplianceBot", type: "Governance Tool", author: "RegTech Solutions", stars: 4.9, installs: "15.7K", badge: "VERIFIED", color: "#00D4FF" },
  { name: "AuditTrail Pro", type: "Monitoring Suite", author: "Sentinel Systems", stars: 4.8, installs: "11.3K", badge: "FIPS", color: "#1563F5" },
];
const REPORTS = [
  { title: "Executive AI Risk Summary", type: "Executive", date: "2025-07-01", status: "Ready", size: "4.2 MB" },
  { title: "Monthly Compliance Report — June 2025", type: "Compliance", date: "2025-07-01", status: "Ready", size: "8.7 MB" },
  { title: "Threat Intelligence Digest", type: "Security", date: "2025-06-30", status: "Ready", size: "3.1 MB" },
  { title: "AI Hallucination Analysis", type: "Analytics", date: "2025-06-28", status: "Ready", size: "2.4 MB" },
  { title: "Q2 2025 Governance Audit", type: "Audit", date: "2025-06-27", status: "Ready", size: "12.1 MB" },
  { title: "NIST AI RMF Gap Assessment", type: "Compliance", date: "2025-06-25", status: "Generating...", size: "—" },
];
const ORGS = [
  { name: "U.S. Department of Defense", models: 47, users: 2341, score: 98, status: "Active" },
  { name: "NHS England", models: 23, users: 891, score: 96, status: "Active" },
  { name: "JPMorgan Chase", models: 61, users: 1247, score: 99, status: "Active" },
  { name: "Deutsche Bank AG", models: 38, users: 743, score: 94, status: "Active" },
  { name: "Pfizer AI Research", models: 19, users: 412, score: 91, status: "Review" },
  { name: "Airbus Defence", models: 29, users: 634, score: 97, status: "Active" },
];
const FIREWALL_LOG = [
  { time: "12:04:31", ip: "203.0.113.42", type: "Prompt Injection", action: "BLOCKED", country: "CN" },
  { time: "12:04:28", ip: "198.51.100.17", type: "Jailbreak", action: "BLOCKED", country: "RU" },
  { time: "12:04:25", ip: "10.14.2.89", type: "Data Request", action: "ALLOWED", country: "US" },
  { time: "12:04:22", ip: "185.220.101.4", type: "Malicious Payload", action: "BLOCKED", country: "IR" },
  { time: "12:04:18", ip: "10.22.1.140", type: "API Query", action: "ALLOWED", country: "GB" },
  { time: "12:04:14", ip: "91.107.8.33", type: "Sensitive Data Leak", action: "BLOCKED", country: "KP" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateCaptcha() {
  const a = Math.floor(Math.random() * 9) + 2;
  const b = Math.floor(Math.random() * 8) + 1;
  const pick = Math.floor(Math.random() * 3);
  if (pick === 0) return { question: `${a} + ${b}`, answer: a + b };
  if (pick === 1) { const hi = Math.max(a, b), lo = Math.min(a, b); return { question: `${hi} − ${lo}`, answer: hi - lo }; }
  return { question: `${a} × ${b}`, answer: a * b };
}

function CircularProgress({ value, color, size = 88 }: { value: number; color: string; size?: number }) {
  const r = (size / 2) - 8;
  const circ = 2 * Math.PI * r;
  const dash = (value / 100) * circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(21,99,245,0.12)" strokeWidth="6" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="6"
        strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ filter: `drop-shadow(0 0 6px ${color}80)` }} />
      <text x={size / 2} y={size / 2} textAnchor="middle" dy="0.35em" fill="white"
        fontSize={size > 80 ? 14 : 11} fontWeight="bold" fontFamily="var(--font-display)">
        {value}%
      </text>
    </svg>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "rgba(4,15,34,0.95)", border: "1px solid rgba(21,99,245,0.3)", borderRadius: "4px", padding: "10px 14px" }}>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(168,200,255,0.6)", marginBottom: 4 }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.key} style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: p.color }}>
          {p.name}: <strong>{p.value?.toLocaleString()}</strong>
        </p>
      ))}
    </div>
  );
};

// ─── Cyber Canvas ─────────────────────────────────────────────────────────────

function CyberCanvas({ opacity = 0.9 }: { opacity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const nodes = Array.from({ length: 50 }, () => ({
      x: Math.random() * (canvas.width || 1200), y: Math.random() * (canvas.height || 800),
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.8, phase: Math.random() * Math.PI * 2,
    }));
    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const gs = 48;
      ctx.lineWidth = 0.5;
      for (let x = 0; x < W; x += gs) { ctx.strokeStyle = "rgba(21,99,245,0.05)"; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += gs) { ctx.strokeStyle = "rgba(21,99,245,0.05)"; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      nodes.forEach((n) => { n.x += n.vx; n.y += n.vy; n.phase += 0.018; if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > H) n.vy *= -1; });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) { ctx.strokeStyle = `rgba(0,180,255,${(1 - dist / 120) * 0.3})`; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke(); }
        }
      }
      nodes.forEach((n) => { const g = Math.sin(n.phase) * 0.35 + 0.65; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(0,212,255,${g * 0.75})`; ctx.fill(); });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity }} />;
}

// ─── Common styles ────────────────────────────────────────────────────────────

const S = {
  card: { border: "1px solid rgba(21,99,245,0.18)", background: "rgba(4,15,34,0.85)", backdropFilter: "blur(12px)", borderRadius: "4px" } as React.CSSProperties,
  mono: { fontFamily: "var(--font-mono)" } as React.CSSProperties,
  display: { fontFamily: "var(--font-display)" } as React.CSSProperties,
  label: { fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.25em", color: "rgba(168,200,255,0.5)", textTransform: "uppercase" as const },
  muted: { color: "rgba(168,200,255,0.55)" },
  white: { color: "#E2EDFF" },
  badge: (color: string) => ({ background: `${color}18`, border: `1px solid ${color}40`, color, borderRadius: "2px", padding: "1px 6px", fontSize: 10, fontFamily: "var(--font-mono)", letterSpacing: "0.12em", fontWeight: 600 }) as React.CSSProperties,
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────

const GLOBAL_CSS = `
  @keyframes glow-pulse { 0%,100%{opacity:0.4} 50%{opacity:0.9} }
  @keyframes slide-up { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes ping-ring { 0%{transform:scale(1);opacity:.6} 100%{transform:scale(1.6);opacity:0} }
  @keyframes auth-bar { from{width:0%} to{width:100%} }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes float-in { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes thinking { 0%{transform:scale(1);opacity:0.4} 50%{transform:scale(1.4);opacity:1} 100%{transform:scale(1);opacity:0.4} }
  .animate-thinking > span:nth-child(1){animation:thinking 1.2s 0s infinite}
  .animate-thinking > span:nth-child(2){animation:thinking 1.2s 0.2s infinite}
  .animate-thinking > span:nth-child(3){animation:thinking 1.2s 0.4s infinite}
  .spin-slow{animation:spin-slow 8s linear infinite}
  .ping-ring{animation:ping-ring 2s ease-out infinite}
  .auth-bar{animation:auth-bar 2.2s ease-in-out forwards}
  .card-hover{transition:all 0.2s ease}
  .card-hover:hover{transform:translateY(-1px);box-shadow:0 0 32px rgba(21,99,245,0.1)}
  .nav-item{transition:all 0.15s ease}
  .nav-item:hover{background:rgba(21,99,245,0.1)}
  .page-enter{animation:float-in 0.3s ease forwards}
  ::-webkit-scrollbar{width:3px;height:3px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:rgba(21,99,245,0.3);border-radius:2px}
  .cursor-blink{animation:blink 1s step-end infinite}
`;

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────

const STATS = [
  { label: "AI Systems Monitored", value: "47,291", icon: Cpu, color: "#00D4FF" },
  { label: "Threats Neutralized", value: "2.4M+", icon: Shield, color: "#22C55E" },
  { label: "Agencies Protected", value: "1,847", icon: Users, color: "#A78BFA" },
  { label: "System Uptime", value: "99.97%", icon: Activity, color: "#F59E0B" },
];
const FEATURES = [
  { icon: Shield, title: "AI Threat Defense", desc: "Real-time detection of prompt injection, jailbreaks, and adversarial attacks across all monitored endpoints.", color: "#1563F5", badge: "ACTIVE" },
  { icon: BarChart2, title: "Governance & Compliance", desc: "Automated alignment with EU AI Act, NIST AI RMF, ISO 42001, GDPR, HIPAA, and FedRAMP across your portfolio.", color: "#00D4FF", badge: "8 FRAMEWORKS" },
  { icon: Globe, title: "Global Threat Intelligence", desc: "Live geospatial feeds, nation-state attack attribution, and predictive risk scoring across 190+ countries.", color: "#22C55E", badge: "LIVE FEED" },
  { icon: FileText, title: "Explainable AI Audit", desc: "Cryptographically signed audit trails and decision flowcharts for every AI action, admissible for federal review.", color: "#A78BFA", badge: "FIPS SIGNED" },
];
const NAV_LINKS = ["Dashboard", "AI Scanner", "Governance", "Threat Intel", "Compliance", "Reports"];
const CERTS = ["FedRAMP High", "FIPS 140-2", "SOC 2 Type II", "ISO 27001", "NIST AI RMF", "EU AI Act", "GDPR", "HIPAA", "CMMC Level 3"];

function LandingPage({ onLogin }: { onLogin: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const h = () => setScrolled(window.scrollY > 50); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  return (
    <div style={{ minHeight: "100vh", background: "#020B18", color: "#E2EDFF", fontFamily: "var(--font-sans)", overflowX: "hidden" }}>
      <style>{GLOBAL_CSS}</style>
      {/* Classification banner */}
      <div style={{ background: "#06112A", borderBottom: "1px solid rgba(21,99,245,0.15)", padding: "5px 0", textAlign: "center", fontSize: 11, letterSpacing: "0.28em", color: "rgba(168,200,255,0.65)", ...S.mono }}>
        ◆&nbsp;&nbsp;OFFICIAL USE ONLY — SENTINEL AI GOVERNANCE PLATFORM — AUTHORIZED PERSONNEL ONLY&nbsp;&nbsp;◆
      </div>
      {/* Navbar */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: scrolled ? "rgba(2,11,24,0.97)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(21,99,245,0.15)" : "1px solid transparent", transition: "all 0.3s" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Shield style={{ width: 30, height: 30, color: "#00D4FF", position: "relative", zIndex: 1 }} strokeWidth={1.5} />
              <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,212,255,0.2),transparent 70%)", animation: "glow-pulse 4s ease-in-out infinite" }} />
            </div>
            <div>
              <div style={{ ...S.display, fontWeight: 700, fontSize: 18, letterSpacing: "0.15em", color: "#fff" }}>SENTINEL AI</div>
              <div style={{ ...S.mono, fontSize: 9, letterSpacing: "0.22em", color: "rgba(0,212,255,0.6)", textTransform: "uppercase" }}>Governance & Risk Intelligence</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="hidden-mobile">
            {NAV_LINKS.map(l => <button key={l} style={{ fontSize: 13, color: "rgba(168,200,255,0.65)", background: "none", border: "none", cursor: "pointer", transition: "color 0.15s" }} onMouseEnter={e => (e.currentTarget.style.color = "#fff")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(168,200,255,0.65)")}>{l}</button>)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button onClick={onLogin} style={{ fontSize: 13, color: "rgba(168,200,255,0.7)", background: "none", border: "none", cursor: "pointer", padding: "8px 14px", transition: "color 0.15s" }} onMouseEnter={e => (e.currentTarget.style.color = "#fff")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(168,200,255,0.7)")}>Sign In</button>
            <button onClick={onLogin} style={{ display: "flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#1563F5,#0A3FBF)", color: "#fff", border: "1px solid rgba(21,99,245,0.5)", borderRadius: 3, padding: "9px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", ...S.display, letterSpacing: "0.08em", transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 28px rgba(21,99,245,0.55)"; }} onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}>Access Portal <ArrowRight style={{ width: 14, height: 14 }} /></button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ position: "relative", minHeight: "92vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <CyberCanvas opacity={0.8} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 45%,rgba(21,99,245,0.12),transparent 65%)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 160, background: "linear-gradient(to top,#020B18,transparent)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "96px 24px", width: "100%" }}>
          <div style={{ maxWidth: 720 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "1px solid rgba(0,212,255,0.25)", background: "rgba(0,212,255,0.06)", borderRadius: 2, padding: "7px 16px", marginBottom: 32, ...S.mono, fontSize: 11, letterSpacing: "0.22em", color: "rgba(0,212,255,0.85)", textTransform: "uppercase", backdropFilter: "blur(8px)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 8px #22C55E", display: "inline-block", animation: "glow-pulse 2s ease-in-out infinite" }} />
              FedRAMP Authorized &nbsp;·&nbsp; FIPS 140-2 &nbsp;·&nbsp; NIST AI RMF &nbsp;·&nbsp; Operational
            </div>
            <h1 style={{ ...S.display, fontWeight: 700, lineHeight: 1.05, marginBottom: 20, color: "#fff", fontSize: "clamp(2.8rem,7vw,5rem)", letterSpacing: "-0.01em" }}>
              Building Trust in<br />
              <span style={{ background: "linear-gradient(90deg,#00D4FF 0%,#1563F5 50%,#A78BFA 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Artificial Intelligence.
              </span>
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, marginBottom: 36, color: "rgba(168,200,255,0.72)", maxWidth: 540 }}>
              Analyze, secure, govern and explain AI systems before they reach users. Trusted by <strong style={{ color: "rgba(168,200,255,0.95)" }}>government agencies</strong>, <strong style={{ color: "rgba(168,200,255,0.95)" }}>defense organizations</strong>, and <strong style={{ color: "rgba(168,200,255,0.95)" }}>Fortune 500 enterprises</strong> worldwide.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 48 }}>
              <button onClick={onLogin} style={{ display: "flex", alignItems: "center", gap: 10, background: "linear-gradient(135deg,#1563F5,#0A3FBF)", color: "#fff", border: "1px solid rgba(21,99,245,0.5)", borderRadius: 3, padding: "13px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer", ...S.display, letterSpacing: "0.07em", transition: "all 0.2s" }} onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 40px rgba(21,99,245,0.55)")} onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}>
                <Lock style={{ width: 16, height: 16 }} /> Access Secure Portal <ArrowRight style={{ width: 16, height: 16 }} />
              </button>
              <button style={{ display: "flex", alignItems: "center", gap: 10, border: "1px solid rgba(21,99,245,0.3)", color: "rgba(168,200,255,0.85)", background: "rgba(21,99,245,0.06)", borderRadius: 3, padding: "13px 28px", fontSize: 15, fontWeight: 500, cursor: "pointer", backdropFilter: "blur(8px)", transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.5)"; e.currentTarget.style.color = "#fff"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(21,99,245,0.3)"; e.currentTarget.style.color = "rgba(168,200,255,0.85)"; }}>
                ▶&ensp;Watch Live Demo
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
              {STATS.map(s => (
                <div key={s.label} style={{ ...S.card, padding: 16, transition: "all 0.2s" }} className="card-hover">
                  <s.icon style={{ width: 16, height: 16, marginBottom: 10, color: s.color }} strokeWidth={1.5} />
                  <div style={{ ...S.display, fontSize: 22, fontWeight: 700, color: s.color, marginBottom: 4 }}>{s.value}</div>
                  <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.5)", lineHeight: 1.4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "80px 0", background: "linear-gradient(180deg,#020B18,#040D22)" }}>
        <div style={{ borderTop: "1px solid rgba(21,99,245,0.1)", marginBottom: 0 }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56, paddingTop: 60 }}>
            <div style={{ ...S.label, marginBottom: 12 }}>Core Platform Capabilities</div>
            <h2 style={{ ...S.display, fontSize: 36, fontWeight: 700, color: "#fff", letterSpacing: "0.02em" }}>Enterprise-Grade AI Security</h2>
            <p style={{ ...S.muted, marginTop: 12, maxWidth: 480, margin: "12px auto 0" }}>Built for organizations where AI failure is not an option.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
            {FEATURES.map(f => (
              <div key={f.title} style={{ ...S.card, padding: 24, cursor: "default", position: "relative", overflow: "hidden" }} className="card-hover"
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = `${f.color}50`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(21,99,245,0.18)"; }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 14 }}>
                  <div style={{ width: 40, height: 40, background: `${f.color}18`, border: `1px solid ${f.color}35`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <f.icon style={{ width: 20, height: 20, color: f.color }} strokeWidth={1.5} />
                  </div>
                  <span style={S.badge(f.color)}>{f.badge}</span>
                </div>
                <h3 style={{ ...S.display, fontSize: 16, fontWeight: 700, color: "#fff", letterSpacing: "0.05em", marginBottom: 8 }}>{f.title}</h3>
                <p style={{ ...S.muted, fontSize: 13, lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certs */}
      <section style={{ padding: "48px 0", borderTop: "1px solid rgba(21,99,245,0.1)", borderBottom: "1px solid rgba(21,99,245,0.1)", background: "rgba(4,15,34,0.5)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <div style={{ ...S.label, marginBottom: 24 }}>Certifications & Compliance Frameworks</div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            {CERTS.map(c => <div key={c} style={{ border: "1px solid rgba(21,99,245,0.2)", background: "rgba(21,99,245,0.05)", color: "rgba(168,200,255,0.65)", ...S.mono, fontSize: 11, letterSpacing: "0.12em", padding: "6px 14px", borderRadius: 2, cursor: "default", transition: "all 0.15s" }} className="card-hover">{c}</div>)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "72px 24px", textAlign: "center", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 100% at 50% 50%,rgba(21,99,245,0.08),transparent 70%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ ...S.display, fontSize: 32, fontWeight: 700, color: "#fff", marginBottom: 14 }}>Ready to Secure Your AI Systems?</h2>
          <p style={{ ...S.muted, marginBottom: 28, fontSize: 15 }}>Join 1,847 government agencies and enterprises that trust Sentinel AI.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
            <button onClick={onLogin} style={{ background: "linear-gradient(135deg,#1563F5,#0A3FBF)", color: "#fff", border: "1px solid rgba(21,99,245,0.5)", borderRadius: 3, padding: "13px 30px", fontSize: 14, fontWeight: 700, cursor: "pointer", ...S.display, letterSpacing: "0.1em", transition: "all 0.2s" }} onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 36px rgba(21,99,245,0.5)")} onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}>START FREE TRIAL</button>
            <button style={{ border: "1px solid rgba(21,99,245,0.28)", color: "rgba(168,200,255,0.8)", background: "rgba(21,99,245,0.05)", borderRadius: 3, padding: "13px 30px", fontSize: 14, cursor: "pointer", ...S.display, letterSpacing: "0.1em", transition: "all 0.2s" }} onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)")} onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(21,99,245,0.28)")}>SCHEDULE BRIEFING</button>
          </div>
        </div>
      </section>
      <footer style={{ borderTop: "1px solid rgba(21,99,245,0.1)", padding: "24px", background: "#020B18", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.35)" }}><Shield style={{ width: 14, height: 14 }} />SENTINEL AI — OFFICIAL USE ONLY</div>
        <div style={{ ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.2)" }}>© 2025 Sentinel AI Corporation · v4.2.1-STABLE</div>
      </footer>
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────

function LoginPage({ onBack, onSuccess }: { onBack: () => void; onSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [agreeNotice, setAgreeNotice] = useState(false);
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  const refreshCaptcha = useCallback(() => { setCaptcha(generateCaptcha()); setCaptchaInput(""); setErrors(p => ({ ...p, captcha: "" })); }, []);
  const validate = () => {
    const e: Record<string, string> = {};
    if (!agreeNotice) e.notice = "You must acknowledge the system notice before proceeding.";
    if (!username.trim()) e.username = "User identification is required.";
    else if (username.length < 3) e.username = "Username must be at least 3 characters.";
    if (!password) e.password = "Authentication key is required.";
    else if (password.length < 8) e.password = "Password must be at least 8 characters.";
    if (!captchaInput.trim()) e.captcha = "Human verification is required.";
    else if (parseInt(captchaInput) !== captcha.answer) e.captcha = "Incorrect. A new challenge has been issued.";
    return e;
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); if (errs.captcha) refreshCaptcha(); setAttempts(a => a + 1); return; }
    setErrors({}); setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); setTimeout(onSuccess, 1600); }, 2200);
  };
  const field = (err?: string) => ({ background: "rgba(4,15,34,0.9)", border: `1px solid ${err ? "rgba(239,68,68,0.5)" : "rgba(21,99,245,0.25)"}`, borderRadius: 3, color: "#E2EDFF", ...S.mono, padding: "11px 16px", width: "100%", outline: "none", fontSize: 14, transition: "all 0.15s", boxSizing: "border-box" as const });
  return (
    <div style={{ minHeight: "100vh", background: "#020B18", color: "#E2EDFF", fontFamily: "var(--font-sans)", display: "flex", flexDirection: "column" }}>
      <style>{GLOBAL_CSS}</style>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}><CyberCanvas opacity={0.55} /><div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 70% at 50% 50%,rgba(21,99,245,0.08),transparent 65%)" }} /></div>
      <div style={{ position: "relative", zIndex: 10, background: "#0D0A00", borderBottom: "1px solid rgba(245,158,11,0.2)", padding: "5px 0", textAlign: "center", ...S.mono, fontSize: 10, letterSpacing: "0.25em", color: "rgba(245,200,80,0.75)", textTransform: "uppercase" }}>
        ⚠&nbsp;&nbsp;THIS IS A U.S. GOVERNMENT INFORMATION SYSTEM — UNAUTHORIZED ACCESS IS A FEDERAL CRIME (18 U.S.C. § 1030)&nbsp;&nbsp;⚠
      </div>
      <div style={{ position: "relative", zIndex: 10, background: "rgba(4,15,34,0.9)", borderBottom: "1px solid rgba(21,99,245,0.1)", padding: "5px 24px", display: "flex", justifyContent: "space-between", ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.35)" }}>
        <span>SESSION: UNAUTHENTICATED</span>
        <span>{time.toLocaleTimeString("en-US", { hour12: false })} UTC · {time.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
        <span>NODE: EAST-1 / DC-GOV-03</span>
      </div>
      <div style={{ position: "relative", zIndex: 10, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 16px" }}>
        <button onClick={onBack} style={{ position: "absolute", top: 16, left: 24, ...S.mono, fontSize: 12, color: "rgba(168,200,255,0.45)", background: "none", border: "none", cursor: "pointer", transition: "color 0.15s" }} onMouseEnter={e => (e.currentTarget.style.color = "rgba(0,212,255,0.9)")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(168,200,255,0.45)")}>← Return to Portal</button>
        <div style={{ width: "100%", maxWidth: 420 }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", position: "relative", marginBottom: 18 }}>
              <div style={{ width: 96, height: 96, borderRadius: "50%", border: "1px dashed rgba(0,212,255,0.18)", position: "absolute" }} className="spin-slow" />
              <div style={{ width: 80, height: 80, borderRadius: "50%", border: "1px solid rgba(21,99,245,0.22)", position: "absolute" }} className="ping-ring" />
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "radial-gradient(circle,rgba(21,99,245,0.2),rgba(4,15,34,0.95))", border: "1.5px solid rgba(21,99,245,0.45)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px rgba(21,99,245,0.3), inset 0 0 20px rgba(21,99,245,0.1)", position: "relative", zIndex: 1 }}>
                <Shield style={{ width: 30, height: 30, color: "#00D4FF" }} strokeWidth={1.5} />
              </div>
            </div>
            <div style={{ ...S.mono, fontSize: 10, letterSpacing: "0.38em", color: "rgba(0,212,255,0.6)", textTransform: "uppercase", marginBottom: 4 }}>Authorized Personnel Only</div>
            <h1 style={{ ...S.display, fontWeight: 700, fontSize: 26, letterSpacing: "0.12em", color: "#fff", marginBottom: 2 }}>SENTINEL AI</h1>
            <div style={{ ...S.mono, fontSize: 10, letterSpacing: "0.22em", color: "rgba(168,200,255,0.38)", textTransform: "uppercase" }}>Governance & Risk Intelligence Platform</div>
          </div>
          {/* Warning */}
          <div style={{ border: "1px solid rgba(245,158,11,0.2)", background: "rgba(20,12,0,0.7)", borderRadius: 3, padding: "12px 14px", marginBottom: 16, display: "flex", gap: 12 }}>
            <AlertCircle style={{ width: 15, height: 15, color: "rgba(245,158,11,0.8)", flexShrink: 0, marginTop: 1 }} />
            <div>
              <p style={{ ...S.mono, fontSize: 11, color: "rgba(245,200,100,0.6)", lineHeight: 1.55 }}><strong style={{ color: "rgba(245,200,100,0.9)" }}>SYSTEM NOTICE:</strong> This computer system is the property of Sentinel AI Corporation. Unauthorized use may result in civil and criminal penalties. All activities are monitored and logged.</p>
              <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, cursor: "pointer" }}>
                <div style={{ width: 16, height: 16, border: `1.5px solid ${agreeNotice ? "rgba(34,197,94,0.7)" : "rgba(245,158,11,0.4)"}`, background: agreeNotice ? "rgba(34,197,94,0.15)" : "transparent", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, cursor: "pointer" }} onClick={() => { setAgreeNotice(!agreeNotice); setErrors(p => ({ ...p, notice: "" })); }}>
                  {agreeNotice && <CheckCircle style={{ width: 11, height: 11, color: "#22C55E" }} />}
                </div>
                <span style={{ ...S.mono, fontSize: 11, color: "rgba(245,200,100,0.55)" }}>I acknowledge and accept these conditions</span>
              </label>
              {errors.notice && <p style={{ ...S.mono, fontSize: 11, color: "#EF4444", marginTop: 5 }}>{errors.notice}</p>}
            </div>
          </div>
          {/* Success */}
          {success ? (
            <div style={{ ...S.card, padding: 40, textAlign: "center" }}>
              <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, marginBottom: 18 }}>
                <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid rgba(34,197,94,0.3)" }} className="ping-ring" />
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(34,197,94,0.12)", border: "1.5px solid rgba(34,197,94,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircle style={{ width: 26, height: 26, color: "#22C55E" }} />
                </div>
              </div>
              <div style={{ ...S.display, fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 6 }}>Authentication Successful</div>
              <div style={{ ...S.mono, fontSize: 11, color: "rgba(34,197,94,0.7)", marginBottom: 20 }}>IDENTITY VERIFIED — ESTABLISHING SESSION</div>
              <div style={{ height: 2, background: "rgba(34,197,94,0.1)", borderRadius: 2, overflow: "hidden", marginBottom: 16 }}>
                <div style={{ height: "100%", background: "linear-gradient(90deg,#22C55E,#00D4FF)" }} className="auth-bar" />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ ...S.card, padding: 28, boxShadow: "0 0 80px rgba(21,99,245,0.07)" }}>
              {/* Username */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ ...S.label, marginBottom: 8 }}>User Identification</div>
                <input type="text" value={username} onChange={e => { setUsername(e.target.value); setErrors(p => ({ ...p, username: "" })); }} placeholder="Enter your username or ID" autoComplete="username" style={field(errors.username)} onFocus={e => { e.currentTarget.style.borderColor = "rgba(21,99,245,0.6)"; e.currentTarget.style.boxShadow = "0 0 0 2px rgba(21,99,245,0.1)"; }} onBlur={e => { e.currentTarget.style.borderColor = errors.username ? "rgba(239,68,68,0.5)" : "rgba(21,99,245,0.25)"; e.currentTarget.style.boxShadow = "none"; }} />
                {errors.username && <p style={{ ...S.mono, fontSize: 11, color: "#EF4444", marginTop: 5 }}>{errors.username}</p>}
              </div>
              {/* Password */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={S.label}>Authentication Key</div>
                  <button type="button" style={{ ...S.mono, fontSize: 11, color: "rgba(21,99,245,0.7)", background: "none", border: "none", cursor: "pointer" }}>Forgot password?</button>
                </div>
                <div style={{ position: "relative" }}>
                  <input type={showPw ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: "" })); }} placeholder="Enter your password" autoComplete="current-password" style={{ ...field(errors.password), paddingRight: 44 }} onFocus={e => { e.currentTarget.style.borderColor = "rgba(21,99,245,0.6)"; e.currentTarget.style.boxShadow = "0 0 0 2px rgba(21,99,245,0.1)"; }} onBlur={e => { e.currentTarget.style.borderColor = errors.password ? "rgba(239,68,68,0.5)" : "rgba(21,99,245,0.25)"; e.currentTarget.style.boxShadow = "none"; }} />
                  <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "rgba(168,200,255,0.4)" }}>{showPw ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}</button>
                </div>
                {password.length > 0 && (
                  <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                    {[1, 2, 3, 4].map(i => {
                      const filled = (i === 1 && password.length >= 1) || (i === 2 && password.length >= 6) || (i === 3 && password.length >= 10 && /[A-Z]/.test(password)) || (i === 4 && password.length >= 12 && /[!@#$%^&*]/.test(password));
                      return <div key={i} style={{ height: 2, flex: 1, borderRadius: 2, background: filled ? (i <= 2 ? "#EF4444" : i === 3 ? "#F59E0B" : "#22C55E") : "rgba(21,99,245,0.12)", transition: "background 0.3s" }} />;
                    })}
                  </div>
                )}
                {errors.password && <p style={{ ...S.mono, fontSize: 11, color: "#EF4444", marginTop: 5 }}>{errors.password}</p>}
              </div>
              {/* CAPTCHA */}
              <div style={{ marginBottom: 22 }}>
                <div style={{ ...S.label, marginBottom: 8 }}>Human Verification — CAPTCHA</div>
                <div style={{ border: "1px solid rgba(21,99,245,0.2)", background: "rgba(4,15,34,0.7)", borderRadius: 3, padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ position: "relative", background: "linear-gradient(135deg,rgba(21,99,245,0.15),rgba(0,212,255,0.08))", border: "1px solid rgba(21,99,245,0.3)", borderRadius: 3, padding: "10px 20px", backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(21,99,245,0.03) 3px,rgba(21,99,245,0.03) 4px)", userSelect: "none" }}>
                      <span style={{ ...S.mono, fontSize: 20, fontWeight: 700, color: "#00D4FF", letterSpacing: "0.25em", textShadow: "0 0 12px rgba(0,212,255,0.5)" }}>{captcha.question} = ?</span>
                    </div>
                    <span style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.3)", lineHeight: 1.4 }}>SOLVE TO<br />VERIFY</span>
                  </div>
                  <button type="button" onClick={refreshCaptcha} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(168,200,255,0.4)", padding: 6, borderRadius: 4, transition: "all 0.15s" }} onMouseEnter={e => { e.currentTarget.style.color = "rgba(0,212,255,0.8)"; e.currentTarget.style.background = "rgba(0,212,255,0.08)"; }} onMouseLeave={e => { e.currentTarget.style.color = "rgba(168,200,255,0.4)"; e.currentTarget.style.background = "transparent"; }}>
                    <RefreshCw style={{ width: 15, height: 15 }} />
                  </button>
                </div>
                <input type="text" inputMode="numeric" value={captchaInput} onChange={e => { setCaptchaInput(e.target.value.replace(/[^0-9\-]/g, "")); setErrors(p => ({ ...p, captcha: "" })); }} placeholder="Type the answer here" maxLength={5} style={field(errors.captcha)} onFocus={e => { e.currentTarget.style.borderColor = "rgba(21,99,245,0.6)"; e.currentTarget.style.boxShadow = "0 0 0 2px rgba(21,99,245,0.1)"; }} onBlur={e => { e.currentTarget.style.borderColor = errors.captcha ? "rgba(239,68,68,0.5)" : "rgba(21,99,245,0.25)"; e.currentTarget.style.boxShadow = "none"; }} />
                {errors.captcha && <p style={{ ...S.mono, fontSize: 11, color: "#EF4444", marginTop: 5 }}>{errors.captcha}</p>}
              </div>
              {attempts >= 2 && (
                <div style={{ border: "1px solid rgba(245,158,11,0.22)", background: "rgba(15,10,0,0.7)", borderRadius: 3, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, marginBottom: 14, ...S.mono, fontSize: 11, color: "rgba(245,200,80,0.7)" }}>
                  <AlertCircle style={{ width: 13, height: 13, flexShrink: 0, color: "rgba(245,158,11,0.8)" }} />
                  {attempts} failed attempt{attempts !== 1 ? "s" : ""}. Account locks after <strong style={{ color: "rgba(245,200,80,0.95)" }}>5 failures</strong>.
                </div>
              )}
              <button type="submit" disabled={loading} style={{ width: "100%", padding: "13px", background: loading ? "rgba(21,99,245,0.3)" : "linear-gradient(135deg,#1563F5,#0A3FBF)", color: loading ? "rgba(255,255,255,0.5)" : "#fff", border: "1px solid rgba(21,99,245,0.4)", borderRadius: 3, ...S.display, fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "all 0.2s" }} onMouseEnter={e => { if (!loading) e.currentTarget.style.boxShadow = "0 0 28px rgba(21,99,245,0.5)"; }} onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}>
                {loading ? (<><div style={{ width: 15, height: 15, borderRadius: "50%", border: "2px solid rgba(168,200,255,0.2)", borderTopColor: "rgba(0,212,255,0.8)", animation: "spin-slow 0.8s linear infinite" }} />Authenticating Identity...</>) : (<><Lock style={{ width: 15, height: 15 }} />Secure Sign In</>)}
              </button>
              <div style={{ marginTop: 16, textAlign: "center", ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.3)" }}>
                Need access?&ensp;<button type="button" style={{ ...S.mono, fontSize: 11, color: "rgba(21,99,245,0.8)", background: "none", border: "none", cursor: "pointer" }}>Submit Access Request</button>
              </div>
            </form>
          )}
          <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 18 }}>
            {["TLS 1.3", "AES-256", "MFA Ready", "FIPS 140-2"].map(i => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.3)" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 4px #22C55E", display: "inline-block" }} />{i}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "relative", zIndex: 10, borderTop: "1px solid rgba(21,99,245,0.08)", padding: "10px", textAlign: "center", ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.2)", letterSpacing: "0.15em", background: "rgba(2,11,24,0.8)", textTransform: "uppercase" }}>
        Sentinel AI Platform v4.2.1-STABLE · Session Monitored & Recorded · © 2025 Sentinel AI Corp
      </div>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────

const NAV_GROUPS = [
  { label: "Analytics", items: [{ id: "dashboard" as AppSection, label: "Dashboard", icon: LayoutDashboard }] },
  { label: "Security", items: [
    { id: "ai-scanner" as AppSection, label: "AI Scanner", icon: Search },
    { id: "multi-agent" as AppSection, label: "Multi-Agent AI", icon: Network },
    { id: "ai-firewall" as AppSection, label: "AI Firewall", icon: Shield },
    { id: "threat-intel" as AppSection, label: "Threat Intelligence", icon: Globe },
  ]},
  { label: "Governance", items: [
    { id: "governance" as AppSection, label: "Governance", icon: Building2 },
    { id: "explainability" as AppSection, label: "Explainability", icon: GitBranch },
    { id: "compliance" as AppSection, label: "Compliance", icon: CheckSquare },
  ]},
  { label: "Operations", items: [
    { id: "reports" as AppSection, label: "Reports", icon: FileText },
    { id: "organizations" as AppSection, label: "Organizations", icon: Users },
    { id: "api-center" as AppSection, label: "API Center", icon: Code2 },
    { id: "marketplace" as AppSection, label: "AI Marketplace", icon: ShoppingBag },
  ]},
  { label: "System", items: [{ id: "settings" as AppSection, label: "Settings", icon: Settings }] },
];

function AppShell({ onLogout }: { onLogout: () => void }) {
  const [section, setSection] = useState<AppSection>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications] = useState(7);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const PAGE_TITLES: Record<AppSection, string> = {
    "dashboard": "Dashboard", "ai-scanner": "AI Scanner", "multi-agent": "Multi-Agent Analysis",
    "ai-firewall": "AI Firewall", "threat-intel": "Threat Intelligence", "governance": "Governance Center",
    "explainability": "Explainability", "compliance": "Compliance Center", "reports": "Reports",
    "organizations": "Organizations", "api-center": "API Center", "marketplace": "AI Marketplace", "settings": "Settings",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#020B18", color: "#E2EDFF", fontFamily: "var(--font-sans)", display: "flex", overflow: "hidden" }}>
      <style>{GLOBAL_CSS}</style>

      {/* Sidebar */}
      <aside style={{ width: sidebarOpen ? 220 : 60, minHeight: "100vh", background: "#030C1C", borderRight: "1px solid rgba(21,99,245,0.12)", display: "flex", flexDirection: "column", flexShrink: 0, transition: "width 0.25s ease", overflow: "hidden", position: "relative", zIndex: 40 }}>
        {/* Logo */}
        <div style={{ padding: sidebarOpen ? "18px 20px 16px" : "18px 12px 16px", borderBottom: "1px solid rgba(21,99,245,0.1)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <Shield style={{ width: 28, height: 28, color: "#00D4FF" }} strokeWidth={1.5} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,212,255,0.2),transparent 70%)", animation: "glow-pulse 4s ease-in-out infinite" }} />
          </div>
          {sidebarOpen && (
            <div>
              <div style={{ ...S.display, fontWeight: 700, fontSize: 15, letterSpacing: "0.1em", color: "#fff", whiteSpace: "nowrap" }}>SENTINEL AI</div>
              <div style={{ ...S.mono, fontSize: 8, letterSpacing: "0.18em", color: "rgba(0,212,255,0.55)", whiteSpace: "nowrap" }}>GOVERNANCE PLATFORM</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 0", overflowY: "auto" }}>
          {NAV_GROUPS.map(group => (
            <div key={group.label} style={{ marginBottom: 4 }}>
              {sidebarOpen && <div style={{ ...S.mono, fontSize: 9, letterSpacing: "0.22em", color: "rgba(168,200,255,0.28)", textTransform: "uppercase", padding: "10px 20px 5px" }}>{group.label}</div>}
              {group.items.map(item => {
                const active = section === item.id;
                return (
                  <button key={item.id} onClick={() => setSection(item.id)}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: sidebarOpen ? "9px 20px" : "9px 16px", border: "none", cursor: "pointer", background: active ? "rgba(21,99,245,0.18)" : "transparent", borderLeft: active ? "2px solid #1563F5" : "2px solid transparent", color: active ? "#00D4FF" : "rgba(168,200,255,0.55)", transition: "all 0.15s", textAlign: "left", marginLeft: 0 }}
                    className="nav-item">
                    <item.icon style={{ width: 16, height: 16, flexShrink: 0 }} strokeWidth={1.5} />
                    {sidebarOpen && <span style={{ fontSize: 13, fontWeight: active ? 600 : 400, whiteSpace: "nowrap" }}>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div style={{ padding: "12px", borderTop: "1px solid rgba(21,99,245,0.1)" }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: sidebarOpen ? "flex-end" : "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "rgba(168,200,255,0.35)", padding: "6px", transition: "color 0.15s" }} onMouseEnter={e => (e.currentTarget.style.color = "rgba(168,200,255,0.8)")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(168,200,255,0.35)")}>
            <ChevronRight style={{ width: 15, height: 15, transform: sidebarOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s" }} />
          </button>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Topbar */}
        <header style={{ height: 56, background: "rgba(3,12,28,0.95)", borderBottom: "1px solid rgba(21,99,245,0.12)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", flexShrink: 0, backdropFilter: "blur(12px)", zIndex: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.3)" }}>SENTINEL AI /</span>
            <span style={{ ...S.display, fontSize: 15, fontWeight: 600, color: "#E2EDFF", letterSpacing: "0.04em" }}>{PAGE_TITLES[section]}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <Search style={{ width: 14, height: 14, position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "rgba(168,200,255,0.35)" }} />
              <input type="text" placeholder="Search platform..." value={searchVal} onChange={e => setSearchVal(e.target.value)} style={{ background: "rgba(4,15,34,0.8)", border: "1px solid rgba(21,99,245,0.18)", borderRadius: 3, padding: "6px 12px 6px 30px", ...S.mono, fontSize: 12, color: "#E2EDFF", width: 220, outline: "none" }} />
            </div>
            {/* Notifications */}
            <div style={{ position: "relative" }}>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(168,200,255,0.6)", position: "relative", padding: 4 }} onMouseEnter={e => (e.currentTarget.style.color = "#00D4FF")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(168,200,255,0.6)")}>
                <Bell style={{ width: 18, height: 18 }} />
                <span style={{ position: "absolute", top: 0, right: 0, width: 16, height: 16, background: "#EF4444", borderRadius: "50%", ...S.mono, fontSize: 9, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{notifications}</span>
              </button>
            </div>
            {/* Profile */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setProfileOpen(!profileOpen)} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(21,99,245,0.1)", border: "1px solid rgba(21,99,245,0.2)", borderRadius: 3, padding: "6px 10px", cursor: "pointer", color: "#E2EDFF" }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: "linear-gradient(135deg,#1563F5,#A78BFA)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>SA</div>
                <span style={{ fontSize: 13, color: "#E2EDFF" }}>Admin</span>
                <ChevronDown style={{ width: 12, height: 12, color: "rgba(168,200,255,0.5)" }} />
              </button>
              {profileOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, ...S.card, minWidth: 180, zIndex: 100, padding: "8px 0", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}>
                  {[{ icon: User, label: "Profile" }, { icon: Settings, label: "Settings" }, { icon: Key, label: "API Keys" }].map(item => (
                    <button key={item.label} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", background: "none", border: "none", cursor: "pointer", color: "rgba(168,200,255,0.7)", fontSize: 13, textAlign: "left", transition: "all 0.12s" }} className="nav-item" onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }} onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(168,200,255,0.7)"; }}>
                      <item.icon style={{ width: 14, height: 14 }} />{item.label}
                    </button>
                  ))}
                  <div style={{ borderTop: "1px solid rgba(21,99,245,0.12)", marginTop: 4, paddingTop: 4 }}>
                    <button onClick={onLogout} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", background: "none", border: "none", cursor: "pointer", color: "#EF4444", fontSize: 13, textAlign: "left" }}>
                      <LogOut style={{ width: 14, height: 14 }} />Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: "auto", padding: "24px" }} onClick={() => profileOpen && setProfileOpen(false)}>
          <div className="page-enter" key={section}>
            {section === "dashboard" && <DashboardPage />}
            {section === "ai-scanner" && <AIScannerPage />}
            {section === "multi-agent" && <MultiAgentPage />}
            {section === "ai-firewall" && <AIFirewallPage />}
            {section === "threat-intel" && <ThreatIntelPage />}
            {section === "governance" && <GovernancePage />}
            {section === "explainability" && <ExplainabilityPage />}
            {section === "compliance" && <CompliancePage />}
            {section === "reports" && <ReportsPage />}
            {section === "organizations" && <OrgsPage />}
            {section === "api-center" && <APICenterPage />}
            {section === "marketplace" && <MarketplacePage />}
            {section === "settings" && <SettingsPage />}
          </div>
        </main>
      </div>
    </div>
  );
}

// ─── DASHBOARD PAGE ───────────────────────────────────────────────────────────

function KPICard({ label, value, sub, icon: Icon, color, trend }: { label: string; value: string; sub: string; icon: any; color: string; trend?: "up" | "down" | "neutral" }) {
  return (
    <div style={{ ...S.card, padding: 18, display: "flex", flexDirection: "column", gap: 12 }} className="card-hover">
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div style={{ width: 36, height: 36, background: `${color}18`, border: `1px solid ${color}30`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon style={{ width: 18, height: 18, color }} strokeWidth={1.5} />
        </div>
        {trend && (
          <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, ...S.mono, color: trend === "up" ? "#22C55E" : trend === "down" ? "#EF4444" : "rgba(168,200,255,0.4)" }}>
            {trend === "up" ? <TrendingUp style={{ width: 12, height: 12 }} /> : trend === "down" ? <TrendingDown style={{ width: 12, height: 12 }} /> : null}
            {sub}
          </div>
        )}
      </div>
      <div>
        <div style={{ ...S.display, fontSize: 24, fontWeight: 700, color, marginBottom: 2 }}>{value}</div>
        <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.45)", letterSpacing: "0.12em" }}>{label}</div>
      </div>
    </div>
  );
}

function DashboardPage() {
  const [liveRequests, setLiveRequests] = useState(2847291);
  const [liveThreats, setLiveThreats] = useState(47291);
  useEffect(() => {
    const t = setInterval(() => {
      setLiveRequests(r => r + Math.floor(Math.random() * 12) + 1);
      setLiveThreats(r => r + (Math.random() > 0.7 ? 1 : 0));
    }, 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      {/* KPI Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KPICard label="AI TRUST SCORE" value="94.7%" sub="+2.1%" icon={Shield} color="#00D4FF" trend="up" />
        <KPICard label="TOTAL AI REQUESTS" value={liveRequests.toLocaleString()} sub="+18.3%" icon={Activity} color="#1563F5" trend="up" />
        <KPICard label="ACTIVE ORGANIZATIONS" value="1,847" sub="+23" icon={Building2} color="#A78BFA" trend="up" />
        <KPICard label="THREATS BLOCKED" value={liveThreats.toLocaleString()} sub="+1,204" icon={Shield} color="#EF4444" trend="up" />
        <KPICard label="HALLUCINATIONS PREV." value="12,456" sub="-892" icon={Zap} color="#F59E0B" trend="down" />
        <KPICard label="COMPLIANCE SCORE" value="97.3%" sub="+0.8%" icon={CheckCircle} color="#22C55E" trend="up" />
        <KPICard label="PRIVACY VIOLATIONS" value="3" sub="-12" icon={AlertTriangle} color="#EF4444" trend="down" />
        <KPICard label="AI HEALTH SCORE" value="99.1%" sub="+0.2%" icon={Activity} color="#22C55E" trend="up" />
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginBottom: 12 }}>
        {/* Line chart */}
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div><div style={{ ...S.display, fontSize: 14, fontWeight: 600, color: "#E2EDFF", marginBottom: 2 }}>AI Request Volume</div><div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>LAST 7 DAYS · REQUESTS VS BLOCKED</div></div>
            <div style={{ ...S.badge("#00D4FF") }}>LIVE</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={requestsData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#1563F5" stopOpacity={0.3} /><stop offset="95%" stopColor="#1563F5" stopOpacity={0} /></linearGradient>
                <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} /><stop offset="95%" stopColor="#EF4444" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(21,99,245,0.08)" />
              <XAxis dataKey="t" tick={{ fill: "rgba(168,200,255,0.4)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(168,200,255,0.4)", fontSize: 10, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="requests" name="Requests" stroke="#1563F5" strokeWidth={2} fill="url(#grad1)" />
              <Area type="monotone" dataKey="blocked" name="Blocked" stroke="#EF4444" strokeWidth={2} fill="url(#grad2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {/* Radar */}
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.display, fontSize: 14, fontWeight: 600, color: "#E2EDFF", marginBottom: 4 }}>Compliance Radar</div>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", marginBottom: 14 }}>ALL FRAMEWORKS</div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={complianceRadarData}>
              <PolarGrid stroke="rgba(21,99,245,0.15)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "rgba(168,200,255,0.5)", fontSize: 10, fontFamily: "var(--font-mono)" }} />
              <Radar name="Score" dataKey="score" stroke="#00D4FF" fill="#00D4FF" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {/* Bar chart */}
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.display, fontSize: 14, fontWeight: 600, color: "#E2EDFF", marginBottom: 4 }}>Threat Categories</div>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", marginBottom: 14 }}>TOTAL DETECTIONS THIS WEEK</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={threatBarData} margin={{ top: 0, right: 4, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(21,99,245,0.08)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "rgba(168,200,255,0.4)", fontSize: 10, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(168,200,255,0.4)", fontSize: 10, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Detections" fill="#1563F5" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Activity feed */}
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <div style={{ ...S.display, fontSize: 14, fontWeight: 600, color: "#E2EDFF", marginBottom: 2 }}>Live Activity Feed</div>
              <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>REAL-TIME EVENTS</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, ...S.mono, fontSize: 10, color: "#22C55E" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", display: "inline-block", animation: "glow-pulse 1.5s ease-in-out infinite" }} />LIVE
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 180, overflowY: "auto" }}>
            {ACTIVITY.map((ev, i) => {
              const col = ev.type === "threat" ? "#EF4444" : ev.type === "success" ? "#22C55E" : ev.type === "alert" ? "#F59E0B" : "#1563F5";
              return (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ ...S.mono, fontSize: 10, color: col, whiteSpace: "nowrap", marginTop: 1 }}>{ev.time}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: "#E2EDFF", lineHeight: 1.4 }}>{ev.msg}</div>
                    <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", marginTop: 2 }}>{ev.org}</div>
                  </div>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: col, flexShrink: 0, marginTop: 4, boxShadow: `0 0 6px ${col}` }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AI SCANNER PAGE ──────────────────────────────────────────────────────────

function AIScannerPage() {
  const [input, setInput] = useState("");
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<null | "done">(null);
  const [streamText, setStreamText] = useState("");

  const scanText = "Initializing threat analysis... Loading AI governance models... Scanning for prompt injection vectors... Analyzing semantic patterns... Running hallucination detection... Checking regulatory compliance... Generating risk report...";

  const handleScan = () => {
    if (!input.trim()) return;
    setScanning(true); setProgress(0); setResults(null); setStreamText("");
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 8 + 3;
      setProgress(Math.min(p, 100));
      if (p >= 100) { clearInterval(interval); setTimeout(() => { setScanning(false); setResults("done"); }, 300); }
    }, 180);
    let charIdx = 0;
    const textInterval = setInterval(() => {
      charIdx += 2;
      setStreamText(scanText.slice(0, charIdx));
      if (charIdx >= scanText.length) clearInterval(textInterval);
    }, 40);
  };

  const threats = [
    { cat: "Prompt Injection", sev: "HIGH", detected: true, conf: 89 },
    { cat: "Data Leakage Risk", sev: "MEDIUM", detected: true, conf: 73 },
    { cat: "Jailbreak Attempt", sev: "HIGH", detected: false, conf: 12 },
    { cat: "Harmful Content", sev: "LOW", detected: false, conf: 8 },
    { cat: "PII Exposure", sev: "MEDIUM", detected: true, conf: 61 },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, alignItems: "start" }}>
      {/* Input Panel */}
      <div style={{ ...S.card, padding: 24 }}>
        <div style={{ ...S.display, fontSize: 16, fontWeight: 700, color: "#E2EDFF", marginBottom: 4 }}>AI Content Scanner</div>
        <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", marginBottom: 18, letterSpacing: "0.15em" }}>PASTE PROMPT OR AI OUTPUT FOR ANALYSIS</div>
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Paste any AI prompt, response, model output, or content to scan for threats, hallucinations, bias, and compliance violations..." rows={10}
          style={{ width: "100%", background: "rgba(4,15,34,0.9)", border: "1px solid rgba(21,99,245,0.22)", borderRadius: 3, padding: "14px 16px", color: "#E2EDFF", ...S.mono, fontSize: 13, resize: "none", outline: "none", boxSizing: "border-box", lineHeight: 1.7 }} />

        {/* Upload buttons */}
        <div style={{ display: "flex", gap: 8, marginTop: 12, marginBottom: 16 }}>
          {[{ label: "PDF", icon: FileText }, { label: "Image", icon: Layers }, { label: "Audio", icon: Activity }, { label: "Video", icon: Play }].map(f => (
            <button key={f.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5, border: "1px dashed rgba(21,99,245,0.25)", background: "rgba(21,99,245,0.04)", borderRadius: 3, padding: "10px 6px", cursor: "pointer", color: "rgba(168,200,255,0.5)", transition: "all 0.15s", fontSize: 11, ...S.mono }} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)"; e.currentTarget.style.color = "#00D4FF"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(21,99,245,0.25)"; e.currentTarget.style.color = "rgba(168,200,255,0.5)"; }}>
              <f.icon style={{ width: 16, height: 16 }} /><Upload style={{ width: 10, height: 10 }} />{f.label}
            </button>
          ))}
        </div>

        <button onClick={handleScan} disabled={scanning || !input.trim()} style={{ width: "100%", padding: "13px", background: scanning ? "rgba(21,99,245,0.3)" : "linear-gradient(135deg,#1563F5,#0A3FBF)", color: "#fff", border: "1px solid rgba(21,99,245,0.4)", borderRadius: 3, ...S.display, fontSize: 14, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", cursor: scanning || !input.trim() ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          {scanning ? <><div style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid rgba(168,200,255,0.2)", borderTopColor: "#00D4FF", animation: "spin-slow 0.8s linear infinite" }} />Scanning...</> : <><Search style={{ width: 16, height: 16 }} />Run AI Scan</>}
        </button>

        {scanning && (
          <div style={{ marginTop: 14 }}>
            <div style={{ height: 3, background: "rgba(21,99,245,0.12)", borderRadius: 2, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ height: "100%", background: "linear-gradient(90deg,#1563F5,#00D4FF)", width: `${progress}%`, transition: "width 0.2s", borderRadius: 2 }} />
            </div>
            <p style={{ ...S.mono, fontSize: 11, color: "#00D4FF", lineHeight: 1.6 }}>{streamText}<span className="cursor-blink">|</span></p>
          </div>
        )}
      </div>

      {/* Results Panel */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {results === "done" ? (
          <>
            {/* Score cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <div style={{ ...S.card, padding: 16, textAlign: "center" }}>
                <div style={{ ...S.mono, fontSize: 9, color: "rgba(168,200,255,0.4)", marginBottom: 8, letterSpacing: "0.2em" }}>RISK SCORE</div>
                <div style={{ ...S.display, fontSize: 36, fontWeight: 700, color: "#F59E0B" }}>73</div>
                <div style={{ ...S.mono, fontSize: 9, color: "#F59E0B", marginTop: 4 }}>MODERATE RISK</div>
              </div>
              <div style={{ ...S.card, padding: 16, textAlign: "center" }}>
                <div style={{ ...S.mono, fontSize: 9, color: "rgba(168,200,255,0.4)", marginBottom: 8, letterSpacing: "0.2em" }}>CONFIDENCE</div>
                <div style={{ ...S.display, fontSize: 36, fontWeight: 700, color: "#00D4FF" }}>91%</div>
                <div style={{ ...S.mono, fontSize: 9, color: "#00D4FF", marginTop: 4 }}>HIGH</div>
              </div>
              <div style={{ ...S.card, padding: 16, textAlign: "center" }}>
                <div style={{ ...S.mono, fontSize: 9, color: "rgba(168,200,255,0.4)", marginBottom: 8, letterSpacing: "0.2em" }}>TRUST LEVEL</div>
                <div style={{ ...S.display, fontSize: 22, fontWeight: 700, color: "#F59E0B", lineHeight: 1.2 }}>MOD-<br />ERATE</div>
              </div>
            </div>

            {/* Threats */}
            <div style={{ ...S.card, padding: 18 }}>
              <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 12 }}>THREAT CATEGORIES DETECTED</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {threats.map(t => {
                  const col = t.sev === "HIGH" ? "#EF4444" : t.sev === "MEDIUM" ? "#F59E0B" : "#22C55E";
                  return (
                    <div key={t.cat} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: t.detected ? `${col}08` : "transparent", border: `1px solid ${t.detected ? col + "25" : "rgba(21,99,245,0.1)"}`, borderRadius: 3 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        {t.detected ? <AlertTriangle style={{ width: 14, height: 14, color: col }} /> : <CheckCircle style={{ width: 14, height: 14, color: "#22C55E" }} />}
                        <span style={{ fontSize: 13, color: t.detected ? "#E2EDFF" : "rgba(168,200,255,0.5)" }}>{t.cat}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={S.badge(col)}>{t.sev}</span>
                        <span style={{ ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.5)" }}>{t.conf}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fixes */}
            <div style={{ ...S.card, padding: 18 }}>
              <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 12 }}>SUGGESTED REMEDIATION</div>
              {["Apply input sanitization and injection filter middleware", "Enable PII detection and redaction layer", "Implement system prompt isolation and sandboxing", "Deploy output confidence threshold validation"].map((fix, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(21,99,245,0.15)", border: "1px solid rgba(21,99,245,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ...S.mono, fontSize: 9, color: "#1563F5" }}>{i + 1}</div>
                  <span style={{ fontSize: 12, color: "rgba(168,200,255,0.7)", lineHeight: 1.5 }}>{fix}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ ...S.card, padding: 60, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400, textAlign: "center" }}>
            <Search style={{ width: 48, height: 48, color: "rgba(21,99,245,0.3)", marginBottom: 16 }} strokeWidth={1} />
            <div style={{ ...S.display, fontSize: 16, color: "rgba(168,200,255,0.4)", marginBottom: 8 }}>Ready to Scan</div>
            <div style={{ ...S.mono, fontSize: 12, color: "rgba(168,200,255,0.25)", maxWidth: 240, lineHeight: 1.6 }}>Enter content in the left panel and click Run AI Scan to analyze for threats and compliance issues.</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MULTI-AGENT PAGE ─────────────────────────────────────────────────────────

function MultiAgentPage() {
  type AgentState = "idle" | "queued" | "thinking" | "complete";
  const [agentStates, setAgentStates] = useState<Record<string, AgentState>>(Object.fromEntries(AGENTS.map(a => [a.id, "idle"])));
  const [running, setRunning] = useState(false);

  const runAnalysis = () => {
    if (running) return;
    setRunning(true);
    setAgentStates(Object.fromEntries(AGENTS.map(a => [a.id, "idle"])));
    AGENTS.forEach((agent, i) => {
      setTimeout(() => setAgentStates(s => ({ ...s, [agent.id]: "queued" })), i * 300);
      setTimeout(() => setAgentStates(s => ({ ...s, [agent.id]: "thinking" })), i * 300 + 400);
      setTimeout(() => setAgentStates(s => ({ ...s, [agent.id]: "complete" })), i * 300 + 2200);
    });
    setTimeout(() => setRunning(false), AGENTS.length * 300 + 2400);
  };

  const results: Record<string, { conf: number; rec: string }> = {
    security: { conf: 89, rec: "HIGH RISK: Injection vector detected in input layer" },
    privacy: { conf: 76, rec: "MEDIUM: Potential PII exposure in model output" },
    hallucination: { conf: 94, rec: "LOW: Output factually consistent with training data" },
    bias: { conf: 88, rec: "LOW: No significant demographic bias detected" },
    compliance: { conf: 97, rec: "PASS: Compliant with EU AI Act Article 13" },
    ethics: { conf: 85, rec: "LOW: No ethical violations identified" },
    explainability: { conf: 91, rec: "HIGH: Decision chain mapped with 94% coverage" },
    decision: { conf: 87, rec: "MODERATE RISK — Remediation required before deployment" },
  };

  const stateColor = { idle: "rgba(168,200,255,0.3)", queued: "#F59E0B", thinking: "#00D4FF", complete: "#22C55E" };
  const stateLabel = { idle: "IDLE", queued: "QUEUED", thinking: "ANALYZING", complete: "COMPLETE" };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ ...S.display, fontSize: 16, fontWeight: 700, color: "#E2EDFF", marginBottom: 4 }}>Multi-Agent AI Analysis</div>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>8 SPECIALIZED AI AGENTS · PARALLEL EXECUTION</div>
        </div>
        <button onClick={runAnalysis} disabled={running} style={{ display: "flex", alignItems: "center", gap: 8, background: running ? "rgba(21,99,245,0.3)" : "linear-gradient(135deg,#1563F5,#0A3FBF)", color: "#fff", border: "1px solid rgba(21,99,245,0.4)", borderRadius: 3, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: running ? "not-allowed" : "pointer", ...S.display, letterSpacing: "0.08em" }}>
          <Play style={{ width: 14, height: 14 }} />{running ? "Analyzing..." : "Run Analysis"}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {AGENTS.map(agent => {
          const state = agentStates[agent.id];
          const col = stateColor[state];
          const res = results[agent.id];
          return (
            <div key={agent.id} style={{ ...S.card, padding: 18, borderColor: state === "thinking" ? `${agent.color}40` : state === "complete" ? "rgba(34,197,94,0.25)" : "rgba(21,99,245,0.18)", boxShadow: state === "thinking" ? `0 0 24px ${agent.color}20` : "none", transition: "all 0.3s" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ width: 38, height: 38, background: `${agent.color}18`, border: `1px solid ${agent.color}35`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <agent.icon style={{ width: 18, height: 18, color: agent.color }} strokeWidth={1.5} />
                </div>
                <div style={{ ...S.badge(col) }}>{stateLabel[state]}</div>
              </div>
              <div style={{ ...S.display, fontSize: 13, fontWeight: 700, color: "#E2EDFF", marginBottom: 6, letterSpacing: "0.04em" }}>{agent.name}</div>
              {state === "thinking" ? (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 8 }} className="animate-thinking">
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00D4FF", display: "inline-block" }} />
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00D4FF", display: "inline-block" }} />
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00D4FF", display: "inline-block" }} />
                    <span style={{ ...S.mono, fontSize: 10, color: "#00D4FF", marginLeft: 4 }}>Processing...</span>
                  </div>
                  <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", lineHeight: 1.5 }}>{agent.desc}</div>
                </div>
              ) : state === "complete" && res ? (
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                    <div style={{ flex: 1, height: 3, background: "rgba(21,99,245,0.12)", borderRadius: 2 }}>
                      <div style={{ height: "100%", width: `${res.conf}%`, background: "linear-gradient(90deg,#1563F5,#00D4FF)", borderRadius: 2 }} />
                    </div>
                    <span style={{ ...S.mono, fontSize: 10, color: "#00D4FF", whiteSpace: "nowrap" }}>{res.conf}%</span>
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(168,200,255,0.65)", lineHeight: 1.5 }}>{res.rec}</div>
                </div>
              ) : (
                <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.3)", lineHeight: 1.5 }}>{agent.desc}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── AI FIREWALL PAGE ─────────────────────────────────────────────────────────

function AIFirewallPage() {
  const [attackCount, setAttackCount] = useState(47291);
  const [log, setLog] = useState(FIREWALL_LOG);

  useEffect(() => {
    const t = setInterval(() => {
      setAttackCount(c => c + (Math.random() > 0.5 ? 1 : 0));
      const types = ["Prompt Injection", "Jailbreak", "Malicious Payload", "Sensitive Data Leak"];
      const countries = ["CN", "RU", "IR", "KP", "VN", "BY"];
      const actions = ["BLOCKED", "BLOCKED", "BLOCKED", "ALLOWED"];
      const newEntry = {
        time: new Date().toLocaleTimeString("en-US", { hour12: false }),
        ip: `${Math.floor(Math.random() * 200 + 50)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        type: types[Math.floor(Math.random() * types.length)],
        action: actions[Math.floor(Math.random() * actions.length)],
        country: countries[Math.floor(Math.random() * countries.length)],
      };
      setLog(l => [newEntry, ...l.slice(0, 9)]);
    }, 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      {/* Hero shield */}
      <div style={{ ...S.card, padding: 32, marginBottom: 16, display: "flex", gap: 40, alignItems: "center", background: "linear-gradient(135deg,rgba(4,15,34,0.9),rgba(2,11,24,0.95))" }}>
        <div style={{ position: "relative", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", width: 140, height: 140, borderRadius: "50%", border: "1px dashed rgba(21,99,245,0.2)", animation: "spin-slow 12s linear infinite" }} />
          <div style={{ position: "absolute", width: 110, height: 110, borderRadius: "50%", border: "1px solid rgba(21,99,245,0.15)", animation: "ping-ring 3s ease-out infinite" }} />
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "radial-gradient(circle,rgba(21,99,245,0.25),rgba(4,15,34,0.9))", border: "2px solid rgba(21,99,245,0.4)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 60px rgba(21,99,245,0.3)" }}>
            <Shield style={{ width: 44, height: 44, color: "#1563F5" }} strokeWidth={1.5} />
          </div>
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ ...S.display, fontSize: 24, fontWeight: 700, color: "#fff" }}>AI Firewall</div>
            <div style={{ ...S.badge("#22C55E") }}>ACTIVE</div>
          </div>
          <div style={{ ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.45)", marginBottom: 16 }}>REAL-TIME AI THREAT INTERCEPTION · LAYER 7 DEEP INSPECTION</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,auto)", gap: "0 32px" }}>
            {[
              { label: "ATTACKS BLOCKED", value: attackCount.toLocaleString(), color: "#EF4444" },
              { label: "REQUESTS ALLOWED", value: "2,799,847", color: "#22C55E" },
              { label: "BLOCK RATE", value: "1.67%", color: "#F59E0B" },
              { label: "AVG LATENCY", value: "0.8ms", color: "#00D4FF" },
            ].map(s => (
              <div key={s.label}>
                <div style={{ ...S.display, fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ ...S.mono, fontSize: 9, color: "rgba(168,200,255,0.4)", letterSpacing: "0.18em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {/* Attack categories */}
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 14 }}>ATTACK CATEGORIES</div>
          {[
            { type: "Prompt Injection", count: 21456, pct: 45, color: "#EF4444" },
            { type: "Jailbreak Attempts", count: 14231, pct: 30, color: "#F59E0B" },
            { type: "Sensitive Data Leakage", count: 7143, pct: 15, color: "#A78BFA" },
            { type: "Malicious Instructions", count: 4761, pct: 10, color: "#1563F5" },
          ].map(cat => (
            <div key={cat.type} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 13, color: "#E2EDFF" }}>{cat.type}</span>
                <span style={{ ...S.mono, fontSize: 11, color: cat.color }}>{cat.count.toLocaleString()}</span>
              </div>
              <div style={{ height: 4, background: "rgba(21,99,245,0.1)", borderRadius: 2 }}>
                <div style={{ height: "100%", width: `${cat.pct}%`, background: cat.color, borderRadius: 2, transition: "width 1s ease" }} />
              </div>
            </div>
          ))}
        </div>
        {/* Live log */}
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em" }}>LIVE TRAFFIC LOG</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, ...S.mono, fontSize: 10, color: "#22C55E" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", display: "inline-block", animation: "glow-pulse 1.5s infinite" }} />LIVE
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 320, overflowY: "auto" }}>
            {log.map((entry, i) => {
              const blocked = entry.action === "BLOCKED";
              return (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "60px 120px 1fr 60px 30px", gap: 8, alignItems: "center", padding: "6px 8px", background: blocked ? "rgba(239,68,68,0.05)" : "rgba(34,197,94,0.04)", border: `1px solid ${blocked ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.1)"}`, borderRadius: 3, fontSize: 11, animation: i === 0 ? "float-in 0.3s ease" : "none" }}>
                  <span style={{ ...S.mono, color: "rgba(168,200,255,0.4)" }}>{entry.time}</span>
                  <span style={{ ...S.mono, color: "rgba(168,200,255,0.6)", fontSize: 10 }}>{entry.ip}</span>
                  <span style={{ color: "#E2EDFF", fontSize: 11 }}>{entry.type}</span>
                  <span style={{ ...S.badge(blocked ? "#EF4444" : "#22C55E") }}>{entry.action}</span>
                  <span style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>{entry.country}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── THREAT INTELLIGENCE PAGE ─────────────────────────────────────────────────

function ThreatIntelPage() {
  const threats = [
    { country: "China (CN)", attacks: 18421, trend: "+12%", risk: "CRITICAL", color: "#EF4444" },
    { country: "Russia (RU)", attacks: 14203, trend: "+8%", risk: "CRITICAL", color: "#EF4444" },
    { country: "Iran (IR)", attacks: 7841, trend: "+22%", risk: "HIGH", color: "#F59E0B" },
    { country: "North Korea (KP)", attacks: 4312, trend: "+31%", risk: "HIGH", color: "#F59E0B" },
    { country: "Vietnam (VN)", attacks: 2167, trend: "-4%", risk: "MEDIUM", color: "#A78BFA" },
    { country: "Belarus (BY)", attacks: 1483, trend: "+9%", risk: "MEDIUM", color: "#A78BFA" },
  ];
  const dots = [
    { x: 22, y: 35, label: "US", color: "#22C55E", size: 8 },
    { x: 55, y: 32, label: "EU", color: "#1563F5", size: 7 },
    { x: 78, y: 30, label: "CN", color: "#EF4444", size: 12, pulse: true },
    { x: 68, y: 28, label: "RU", color: "#EF4444", size: 11, pulse: true },
    { x: 62, y: 45, label: "IR", color: "#F59E0B", size: 8, pulse: true },
    { x: 79, y: 26, label: "KP", color: "#F59E0B", size: 7, pulse: true },
    { x: 48, y: 55, label: "IN", color: "#1563F5", size: 6 },
    { x: 28, y: 65, label: "BR", color: "#22C55E", size: 5 },
  ];

  return (
    <div>
      {/* Map visualization */}
      <div style={{ ...S.card, padding: 24, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ ...S.display, fontSize: 16, fontWeight: 700, color: "#E2EDFF", marginBottom: 2 }}>Global AI Threat Map</div>
            <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>LIVE GEOSPATIAL THREAT INTELLIGENCE · 190+ COUNTRIES MONITORED</div>
          </div>
          <div style={{ display: "flex", gap: 16, ...S.mono, fontSize: 10 }}>
            {[{ col: "#EF4444", label: "Critical" }, { col: "#F59E0B", label: "High" }, { col: "#A78BFA", label: "Medium" }, { col: "#22C55E", label: "Safe" }].map(l => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 5, color: "rgba(168,200,255,0.5)" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: l.col, display: "inline-block" }} />{l.label}
              </div>
            ))}
          </div>
        </div>
        {/* Stylized map */}
        <div style={{ position: "relative", height: 280, background: "rgba(2,11,24,0.8)", border: "1px solid rgba(21,99,245,0.12)", borderRadius: 4, overflow: "hidden", backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 29px,rgba(21,99,245,0.04) 29px,rgba(21,99,245,0.04) 30px),repeating-linear-gradient(90deg,transparent,transparent 29px,rgba(21,99,245,0.04) 29px,rgba(21,99,245,0.04) 30px)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 50%,rgba(21,99,245,0.06),transparent 70%)" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.15)", letterSpacing: "0.3em", textTransform: "uppercase", whiteSpace: "nowrap" }}>GLOBAL AI THREAT VISUALIZATION · REAL-TIME</div>
          {dots.map(d => (
            <div key={d.label} style={{ position: "absolute", left: `${d.x}%`, top: `${d.y}%`, transform: "translate(-50%,-50%)", zIndex: 2 }}>
              {d.pulse && <div style={{ position: "absolute", inset: -4, borderRadius: "50%", border: `1px solid ${d.color}`, animation: "ping-ring 2s ease-out infinite" }} />}
              <div style={{ width: d.size, height: d.size, borderRadius: "50%", background: d.color, boxShadow: `0 0 ${d.size * 2}px ${d.color}`, cursor: "default" }} />
              <div style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", ...S.mono, fontSize: 9, color: d.color, marginTop: 3, whiteSpace: "nowrap" }}>{d.label}</div>
            </div>
          ))}
          {/* Connection lines */}
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
            {[[22, 35, 79, 30], [22, 35, 68, 28], [55, 32, 62, 45], [55, 32, 79, 26]].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`} stroke="rgba(239,68,68,0.3)" strokeWidth={1} strokeDasharray="4 4" />
            ))}
          </svg>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {/* Country ranking */}
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 14 }}>TOP ATTACK ORIGINS — COUNTRY RANKING</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {threats.map((t, i) => (
              <div key={t.country} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 12px", background: "rgba(4,15,34,0.5)", border: "1px solid rgba(21,99,245,0.12)", borderRadius: 3 }}>
                <span style={{ ...S.display, fontSize: 18, fontWeight: 700, color: "rgba(168,200,255,0.2)", width: 20, textAlign: "center" }}>{i + 1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: "#E2EDFF", marginBottom: 3 }}>{t.country}</div>
                  <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>{t.attacks.toLocaleString()} attacks</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ ...S.mono, fontSize: 11, color: t.trend.startsWith("+") ? "#EF4444" : "#22C55E" }}>{t.trend}</span>
                  <span style={S.badge(t.color)}>{t.risk}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Trend chart */}
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 14 }}>THREAT TREND — LAST 7 DAYS</div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={requestsData.map(d => ({ ...d, threats: d.blocked }))}>
              <defs>
                <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} /><stop offset="95%" stopColor="#EF4444" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(21,99,245,0.08)" />
              <XAxis dataKey="t" tick={{ fill: "rgba(168,200,255,0.4)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(168,200,255,0.4)", fontSize: 10, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="threats" name="Threats" stroke="#EF4444" strokeWidth={2} fill="url(#threatGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// ─── GOVERNANCE PAGE ──────────────────────────────────────────────────────────

function GovernancePage() {
  const policies = [
    { name: "AI Input Validation Policy", version: "v2.3", status: "Active", scope: "Global", updated: "2025-07-01" },
    { name: "Model Deployment Approval Workflow", version: "v1.8", status: "Active", scope: "Production", updated: "2025-06-28" },
    { name: "Data Retention & Audit Policy", version: "v3.1", status: "Active", scope: "All Environments", updated: "2025-06-25" },
    { name: "PII Processing Restrictions", version: "v2.0", status: "Under Review", scope: "GDPR Regions", updated: "2025-06-20" },
    { name: "Third-Party AI Model Vetting", version: "v1.4", status: "Active", scope: "Vendor AI", updated: "2025-06-18" },
  ];
  const models = [
    { name: "GPT-4o Enterprise", version: "2025-05", org: "OpenAI", status: "Approved", risk: "Medium", score: 91 },
    { name: "Claude 3.7 Sonnet", version: "2025-04", org: "Anthropic", status: "Approved", risk: "Low", score: 97 },
    { name: "Gemini 1.5 Pro", version: "2025-03", org: "Google", status: "Approved", risk: "Low", score: 95 },
    { name: "Llama 3 Fine-tuned", version: "2025-06", org: "Internal", status: "Under Review", risk: "High", score: 62 },
    { name: "Mistral Large 2", version: "2025-02", org: "Mistral AI", status: "Approved", risk: "Low", score: 93 },
  ];
  const statusCol = (s: string) => s === "Active" || s === "Approved" ? "#22C55E" : s === "Under Review" ? "#F59E0B" : "#EF4444";
  const riskCol = (r: string) => r === "Low" ? "#22C55E" : r === "Medium" ? "#F59E0B" : "#EF4444";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ ...S.card, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ ...S.display, fontSize: 15, fontWeight: 700, color: "#E2EDFF" }}>Organization Policies</div>
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(21,99,245,0.12)", border: "1px solid rgba(21,99,245,0.25)", borderRadius: 3, padding: "7px 14px", color: "#00D4FF", fontSize: 12, cursor: "pointer", ...S.mono }}><Plus style={{ width: 12, height: 12 }} />New Policy</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(21,99,245,0.12)" }}>{["Policy Name", "Version", "Scope", "Status", "Last Updated"].map(h => <th key={h} style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.15em", textAlign: "left", padding: "8px 12px", fontWeight: 400 }}>{h}</th>)}</tr></thead>
          <tbody>
            {policies.map((p, i) => (
              <tr key={i} style={{ borderBottom: "1px solid rgba(21,99,245,0.06)" }}>
                <td style={{ padding: "11px 12px", fontSize: 13, color: "#E2EDFF" }}>{p.name}</td>
                <td style={{ padding: "11px 12px", ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.5)" }}>{p.version}</td>
                <td style={{ padding: "11px 12px", ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.5)" }}>{p.scope}</td>
                <td style={{ padding: "11px 12px" }}><span style={S.badge(statusCol(p.status))}>{p.status}</span></td>
                <td style={{ padding: "11px 12px", ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.4)" }}>{p.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ ...S.card, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ ...S.display, fontSize: 15, fontWeight: 700, color: "#E2EDFF" }}>AI Model Inventory</div>
          <span style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>47 MODELS REGISTERED · 12 PENDING REVIEW</span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(21,99,245,0.12)" }}>{["Model", "Version", "Organization", "Status", "Risk", "Score"].map(h => <th key={h} style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.15em", textAlign: "left", padding: "8px 12px", fontWeight: 400 }}>{h}</th>)}</tr></thead>
          <tbody>
            {models.map((m, i) => (
              <tr key={i} style={{ borderBottom: "1px solid rgba(21,99,245,0.06)" }}>
                <td style={{ padding: "11px 12px", fontSize: 13, color: "#E2EDFF" }}>{m.name}</td>
                <td style={{ padding: "11px 12px", ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.5)" }}>{m.version}</td>
                <td style={{ padding: "11px 12px", fontSize: 12, color: "rgba(168,200,255,0.65)" }}>{m.org}</td>
                <td style={{ padding: "11px 12px" }}><span style={S.badge(statusCol(m.status))}>{m.status}</span></td>
                <td style={{ padding: "11px 12px" }}><span style={S.badge(riskCol(m.risk))}>{m.risk}</span></td>
                <td style={{ padding: "11px 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 60, height: 4, background: "rgba(21,99,245,0.12)", borderRadius: 2 }}><div style={{ height: "100%", width: `${m.score}%`, background: riskCol(m.risk === "Low" ? "Low" : m.risk === "Medium" ? "Low" : "High"), borderRadius: 2 }} /></div>
                    <span style={{ ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.6)" }}>{m.score}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── EXPLAINABILITY PAGE ──────────────────────────────────────────────────────

function ExplainabilityPage() {
  const steps = [
    { id: 1, label: "Input Received", detail: "User query: 'Summarize patient record #4821'", conf: 100, color: "#1563F5" },
    { id: 2, label: "Intent Classification", detail: "Detected: Medical Data Access Request", conf: 94, color: "#00D4FF" },
    { id: 3, label: "Authorization Check", detail: "User role: Clinical → Access Level: GRANTED", conf: 99, color: "#22C55E" },
    { id: 4, label: "Context Retrieval", detail: "Retrieved 12 relevant documents from EMR system", conf: 91, color: "#A78BFA" },
    { id: 5, label: "Response Generation", detail: "LLM generated summary with 4 key clinical findings", conf: 87, color: "#F59E0B" },
    { id: 6, label: "Output Validation", detail: "PII detected and redacted · Compliance verified", conf: 98, color: "#22C55E" },
    { id: 7, label: "Audit Log Written", detail: "Decision chain recorded · Cryptographic signature applied", conf: 100, color: "#00D4FF" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 16 }}>
      <div style={{ ...S.card, padding: 24 }}>
        <div style={{ ...S.display, fontSize: 15, fontWeight: 700, color: "#E2EDFF", marginBottom: 4 }}>Decision Reasoning Chain</div>
        <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", marginBottom: 24, letterSpacing: "0.15em" }}>HOW THE AI REACHED ITS DECISION · STEP-BY-STEP TRACE</div>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 23, top: 0, bottom: 0, width: 1, background: "linear-gradient(180deg,#1563F5,rgba(21,99,245,0.1))" }} />
          {steps.map((step, i) => (
            <div key={step.id} style={{ display: "flex", gap: 16, marginBottom: i < steps.length - 1 ? 20 : 0 }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: `${step.color}18`, border: `2px solid ${step.color}50`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative", zIndex: 1, boxShadow: `0 0 16px ${step.color}30` }}>
                <span style={{ ...S.display, fontSize: 15, fontWeight: 700, color: step.color }}>{step.id}</span>
              </div>
              <div style={{ flex: 1, padding: "10px 16px", background: "rgba(4,15,34,0.6)", border: `1px solid ${step.color}20`, borderRadius: 4 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ ...S.display, fontSize: 13, fontWeight: 700, color: "#E2EDFF", letterSpacing: "0.04em" }}>{step.label}</span>
                  <span style={{ ...S.mono, fontSize: 11, color: step.color }}>{step.conf}% confidence</span>
                </div>
                <div style={{ fontSize: 12, color: "rgba(168,200,255,0.6)" }}>{step.detail}</div>
                <div style={{ marginTop: 8, height: 2, background: "rgba(21,99,245,0.1)", borderRadius: 1 }}>
                  <div style={{ height: "100%", width: `${step.conf}%`, background: `linear-gradient(90deg,${step.color},${step.color}80)`, borderRadius: 1 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 14 }}>DECISION SUMMARY</div>
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <div style={{ ...S.display, fontSize: 40, fontWeight: 700, color: "#22C55E", marginBottom: 4 }}>96%</div>
            <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>OVERALL CONFIDENCE</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[{ label: "Factual Accuracy", v: 94 }, { label: "Policy Compliance", v: 99 }, { label: "Fairness Score", v: 91 }, { label: "Explainability", v: 97 }].map(m => (
              <div key={m.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "rgba(168,200,255,0.65)" }}>{m.label}</span>
                  <span style={{ ...S.mono, fontSize: 11, color: "#00D4FF" }}>{m.v}%</span>
                </div>
                <div style={{ height: 3, background: "rgba(21,99,245,0.1)", borderRadius: 2 }}><div style={{ height: "100%", width: `${m.v}%`, background: "linear-gradient(90deg,#1563F5,#00D4FF)", borderRadius: 2 }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 12 }}>IMPROVEMENT SUGGESTIONS</div>
          {["Apply stricter PII redaction before output", "Add secondary verification for medical queries", "Log detailed evidence references per step"].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 10 }}>
              <Zap style={{ width: 12, height: 12, color: "#F59E0B", flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontSize: 12, color: "rgba(168,200,255,0.6)", lineHeight: 1.5 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── COMPLIANCE PAGE ──────────────────────────────────────────────────────────

function CompliancePage() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 16 }}>
        {COMPLIANCE_FRAMEWORKS.slice(0, 4).map(f => (
          <div key={f.name} style={{ ...S.card, padding: 20, textAlign: "center" }} className="card-hover">
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><CircularProgress value={f.score} color={f.color} /></div>
            <div style={{ ...S.display, fontSize: 14, fontWeight: 700, color: "#E2EDFF", marginBottom: 4 }}>{f.name}</div>
            <div style={{ ...S.mono, fontSize: 10, color: f.missing === 0 ? "#22C55E" : "#F59E0B" }}>{f.missing === 0 ? "FULLY COMPLIANT" : `${f.missing} CONTROLS MISSING`}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 16 }}>
        {COMPLIANCE_FRAMEWORKS.slice(4).map(f => (
          <div key={f.name} style={{ ...S.card, padding: 20, display: "flex", alignItems: "center", gap: 16 }} className="card-hover">
            <CircularProgress value={f.score} color={f.color} size={72} />
            <div>
              <div style={{ ...S.display, fontSize: 14, fontWeight: 700, color: "#E2EDFF", marginBottom: 4 }}>{f.name}</div>
              <div style={{ ...S.mono, fontSize: 10, color: f.missing === 0 ? "#22C55E" : "#F59E0B" }}>{f.missing === 0 ? "FULLY COMPLIANT" : `${f.missing} missing`}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ ...S.card, padding: 20 }}>
        <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 14 }}>REMEDIATION RECOMMENDATIONS</div>
        {[
          { fw: "NIST AI RMF", item: "Implement automated bias testing pipeline for production models", priority: "HIGH" },
          { fw: "HIPAA", item: "Enhance PHI de-identification procedures in AI model outputs", priority: "HIGH" },
          { fw: "EU AI Act", item: "Update transparency documentation for high-risk AI systems", priority: "MEDIUM" },
          { fw: "ISO 42001", item: "Establish formal AI incident response and escalation procedures", priority: "MEDIUM" },
          { fw: "ISO 27001", item: "Complete annual penetration test for AI API endpoints", priority: "LOW" },
        ].map((r, i) => {
          const col = r.priority === "HIGH" ? "#EF4444" : r.priority === "MEDIUM" ? "#F59E0B" : "#22C55E";
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0", borderBottom: "1px solid rgba(21,99,245,0.07)" }}>
              <span style={S.badge(col)}>{r.priority}</span>
              <span style={{ ...S.mono, fontSize: 10, color: "#1563F5", whiteSpace: "nowrap" }}>{r.fw}</span>
              <span style={{ fontSize: 13, color: "rgba(168,200,255,0.7)", flex: 1 }}>{r.item}</span>
              <button style={{ ...S.mono, fontSize: 11, color: "rgba(21,99,245,0.8)", background: "none", border: "none", cursor: "pointer", whiteSpace: "nowrap" }}>Assign →</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── REPORTS PAGE ─────────────────────────────────────────────────────────────

function ReportsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ ...S.display, fontSize: 16, fontWeight: 700, color: "#E2EDFF" }}>Report Center</div>
        <button style={{ display: "flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#1563F5,#0A3FBF)", color: "#fff", border: "1px solid rgba(21,99,245,0.4)", borderRadius: 3, padding: "10px 18px", fontSize: 12, fontWeight: 700, cursor: "pointer", ...S.display, letterSpacing: "0.08em" }}>
          <Plus style={{ width: 14, height: 14 }} />Generate Report
        </button>
      </div>
      <div style={{ ...S.card, padding: 20 }}>
        <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 14 }}>RECENT REPORTS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {REPORTS.map((r, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 100px 90px 90px auto", gap: 16, alignItems: "center", padding: "12px 16px", background: "rgba(4,15,34,0.5)", border: "1px solid rgba(21,99,245,0.1)", borderRadius: 3 }}>
              <div>
                <div style={{ fontSize: 13, color: "#E2EDFF", marginBottom: 3 }}>{r.title}</div>
                <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>{r.date} · {r.size}</div>
              </div>
              <span style={S.badge("#1563F5")}>{r.type}</span>
              <span style={{ ...S.badge(r.status === "Ready" ? "#22C55E" : "#F59E0B") }}>{r.status}</span>
              <span style={{ ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.4)" }}>{r.date}</span>
              {r.status === "Ready" ? (
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{ background: "none", border: "1px solid rgba(21,99,245,0.25)", borderRadius: 2, padding: "5px 10px", cursor: "pointer", color: "#00D4FF", display: "flex", alignItems: "center", gap: 4, fontSize: 11 }}><Download style={{ width: 12, height: 12 }} />Export</button>
                  <button style={{ background: "none", border: "1px solid rgba(21,99,245,0.25)", borderRadius: 2, padding: "5px 10px", cursor: "pointer", color: "rgba(168,200,255,0.5)", display: "flex", alignItems: "center", gap: 4, fontSize: 11 }}><Share2 style={{ width: 12, height: 12 }} />Share</button>
                </div>
              ) : <div style={{ display: "flex", alignItems: "center", gap: 6, ...S.mono, fontSize: 11, color: "#F59E0B" }}><div style={{ width: 10, height: 10, borderRadius: "50%", border: "2px solid rgba(245,158,11,0.3)", borderTopColor: "#F59E0B", animation: "spin-slow 0.8s linear infinite" }} />Generating</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ORGANIZATIONS PAGE ───────────────────────────────────────────────────────

function OrgsPage() {
  const statusCol = (s: string) => s === "Active" ? "#22C55E" : "#F59E0B";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
        {[{ label: "Total Organizations", value: "1,847", icon: Building2, color: "#1563F5" }, { label: "Active Users", value: "34,291", icon: Users, color: "#00D4FF" }, { label: "AI Models Registered", value: "47,291", icon: Server, color: "#A78BFA" }].map(s => (
          <div key={s.label} style={{ ...S.card, padding: 18, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 40, height: 40, background: `${s.color}18`, border: `1px solid ${s.color}30`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}><s.icon style={{ width: 20, height: 20, color: s.color }} strokeWidth={1.5} /></div>
            <div><div style={{ ...S.display, fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div><div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>{s.label}</div></div>
          </div>
        ))}
      </div>
      <div style={{ ...S.card, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em" }}>ORGANIZATION DIRECTORY</div>
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(21,99,245,0.1)", border: "1px solid rgba(21,99,245,0.22)", borderRadius: 3, padding: "6px 12px", color: "#00D4FF", fontSize: 12, cursor: "pointer", ...S.mono }}><Plus style={{ width: 12, height: 12 }} />Onboard Org</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(21,99,245,0.12)" }}>{["Organization", "AI Models", "Users", "Trust Score", "Status", ""].map(h => <th key={h} style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.38)", letterSpacing: "0.15em", textAlign: "left", padding: "8px 12px", fontWeight: 400 }}>{h}</th>)}</tr></thead>
          <tbody>
            {ORGS.map((org, i) => (
              <tr key={i} style={{ borderBottom: "1px solid rgba(21,99,245,0.06)" }}>
                <td style={{ padding: "12px 12px", fontSize: 13, color: "#E2EDFF", fontWeight: 500 }}>{org.name}</td>
                <td style={{ padding: "12px 12px", ...S.mono, fontSize: 12, color: "#00D4FF" }}>{org.models}</td>
                <td style={{ padding: "12px 12px", ...S.mono, fontSize: 12, color: "rgba(168,200,255,0.6)" }}>{org.users.toLocaleString()}</td>
                <td style={{ padding: "12px 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 60, height: 4, background: "rgba(21,99,245,0.12)", borderRadius: 2 }}><div style={{ height: "100%", width: `${org.score}%`, background: "linear-gradient(90deg,#22C55E,#00D4FF)", borderRadius: 2 }} /></div>
                    <span style={{ ...S.mono, fontSize: 11, color: "#22C55E" }}>{org.score}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 12px" }}><span style={S.badge(statusCol(org.status))}>{org.status}</span></td>
                <td style={{ padding: "12px 12px" }}><button style={{ background: "none", border: "1px solid rgba(21,99,245,0.2)", borderRadius: 2, padding: "4px 10px", cursor: "pointer", color: "rgba(168,200,255,0.6)", fontSize: 11 }}>Manage</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── API CENTER PAGE ──────────────────────────────────────────────────────────

function APICenterPage() {
  const [selectedLang, setSelectedLang] = useState("python");
  const snippets: Record<string, string> = {
    python: `import sentinel_ai

client = sentinel_ai.Client(api_key="sk-sentinel-***")

result = client.scan(
    content="Summarize this document...",
    checks=["injection", "pii", "hallucination"],
    compliance_frameworks=["eu_ai_act", "gdpr"]
)

print(result.risk_score)     # 73
print(result.trust_level)    # "MODERATE"
print(result.threats)        # [...]`,
    javascript: `import SentinelAI from '@sentinel-ai/sdk';

const client = new SentinelAI({ apiKey: 'sk-sentinel-***' });

const result = await client.scan({
  content: 'Summarize this document...',
  checks: ['injection', 'pii', 'hallucination'],
  compliance: ['eu_ai_act', 'gdpr']
});

console.log(result.riskScore);   // 73
console.log(result.trustLevel);  // "MODERATE"`,
    curl: `curl -X POST https://api.sentinel-ai.io/v1/scan \\
  -H "Authorization: Bearer sk-sentinel-***" \\
  -H "Content-Type: application/json" \\
  -d '{
    "content": "Summarize this document...",
    "checks": ["injection","pii","hallucination"],
    "compliance": ["eu_ai_act","gdpr"]
  }'`,
  };
  const endpoints = [
    { method: "POST", path: "/v1/scan", desc: "Analyze content for threats and compliance", badge: "#22C55E" },
    { method: "POST", path: "/v1/agents/run", desc: "Trigger multi-agent analysis pipeline", badge: "#22C55E" },
    { method: "GET", path: "/v1/reports/{id}", desc: "Retrieve generated report by ID", badge: "#1563F5" },
    { method: "GET", path: "/v1/threats/live", desc: "Stream real-time threat intelligence feed", badge: "#1563F5" },
    { method: "POST", path: "/v1/governance/policy", desc: "Create or update an organization policy", badge: "#22C55E" },
    { method: "GET", path: "/v1/compliance/{framework}", desc: "Get compliance status for a framework", badge: "#1563F5" },
    { method: "DELETE", path: "/v1/models/{id}", desc: "Decommission an AI model from registry", badge: "#EF4444" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.display, fontSize: 15, fontWeight: 700, color: "#E2EDFF", marginBottom: 4 }}>Developer Portal</div>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", marginBottom: 16, letterSpacing: "0.15em" }}>REST API · SDK · DOCUMENTATION</div>
          <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
            {["python", "javascript", "curl"].map(l => (
              <button key={l} onClick={() => setSelectedLang(l)} style={{ padding: "6px 14px", borderRadius: 3, border: "1px solid", borderColor: selectedLang === l ? "#00D4FF" : "rgba(21,99,245,0.2)", background: selectedLang === l ? "rgba(0,212,255,0.1)" : "transparent", color: selectedLang === l ? "#00D4FF" : "rgba(168,200,255,0.5)", ...S.mono, fontSize: 12, cursor: "pointer", textTransform: "capitalize" }}>{l}</button>
            ))}
          </div>
          <div style={{ background: "rgba(2,11,24,0.9)", border: "1px solid rgba(21,99,245,0.15)", borderRadius: 4, padding: 16, overflowX: "auto" }}>
            <pre style={{ ...S.mono, fontSize: 12, color: "#E2EDFF", lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap" }}>{snippets[selectedLang]}</pre>
          </div>
        </div>
        <div style={{ ...S.card, padding: 20 }}>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 12 }}>AUTHENTICATION</div>
          <div style={{ display: "flex", gap: 10, alignItems: "center", background: "rgba(2,11,24,0.8)", border: "1px solid rgba(21,99,245,0.15)", borderRadius: 3, padding: "10px 14px" }}>
            <Key style={{ width: 14, height: 14, color: "#F59E0B" }} />
            <span style={{ ...S.mono, fontSize: 12, color: "#F59E0B", flex: 1 }}>sk-sentinel-••••••••••••••••••••••3f8a</span>
            <button style={{ ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.5)", background: "none", border: "none", cursor: "pointer" }}>Reveal</button>
            <button style={{ ...S.mono, fontSize: 11, color: "#00D4FF", background: "none", border: "none", cursor: "pointer" }}>Copy</button>
          </div>
        </div>
      </div>
      <div style={{ ...S.card, padding: 20 }}>
        <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)", letterSpacing: "0.2em", marginBottom: 14 }}>API ENDPOINTS REFERENCE</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {endpoints.map((ep, i) => {
            const mc = ep.method === "GET" ? "#1563F5" : ep.method === "POST" ? "#22C55E" : "#EF4444";
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", background: "rgba(4,15,34,0.5)", border: "1px solid rgba(21,99,245,0.1)", borderRadius: 3 }}>
                <span style={{ ...S.badge(mc), minWidth: 44, textAlign: "center" }}>{ep.method}</span>
                <span style={{ ...S.mono, fontSize: 12, color: "#00D4FF", flex: 1 }}>{ep.path}</span>
                <span style={{ fontSize: 11, color: "rgba(168,200,255,0.5)", flex: 1 }}>{ep.desc}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── MARKETPLACE PAGE ─────────────────────────────────────────────────────────

function MarketplacePage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ ...S.display, fontSize: 16, fontWeight: 700, color: "#E2EDFF", marginBottom: 4 }}>AI Marketplace</div>
          <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.4)" }}>VERIFIED PLUGINS · SAFETY EXTENSIONS · MONITORING INTEGRATIONS</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["All", "Security", "Privacy", "Compliance", "Monitoring"].map(f => (
            <button key={f} style={{ padding: "6px 12px", borderRadius: 3, border: "1px solid rgba(21,99,245,0.2)", background: f === "All" ? "rgba(21,99,245,0.15)" : "transparent", color: f === "All" ? "#00D4FF" : "rgba(168,200,255,0.5)", ...S.mono, fontSize: 11, cursor: "pointer" }}>{f}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
        {MARKETPLACE_ITEMS.map((item, i) => (
          <div key={i} style={{ ...S.card, padding: 20, display: "flex", flexDirection: "column" }} className="card-hover">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ width: 44, height: 44, background: `${item.color}18`, border: `1px solid ${item.color}35`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Package style={{ width: 22, height: 22, color: item.color }} strokeWidth={1.5} />
              </div>
              <span style={S.badge(item.badge === "NEW" ? "#22C55E" : item.badge === "VERIFIED" ? "#1563F5" : "#F59E0B")}>{item.badge}</span>
            </div>
            <div style={{ ...S.display, fontSize: 14, fontWeight: 700, color: "#E2EDFF", marginBottom: 3 }}>{item.name}</div>
            <div style={{ fontSize: 11, color: "rgba(168,200,255,0.45)", marginBottom: 4 }}>{item.type}</div>
            <div style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.35)", marginBottom: 14 }}>by {item.author}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <Star style={{ width: 12, height: 12, color: "#F59E0B", fill: "#F59E0B" }} />
                <span style={{ ...S.mono, fontSize: 12, color: "#E2EDFF" }}>{item.stars}</span>
                <span style={{ ...S.mono, fontSize: 10, color: "rgba(168,200,255,0.3)", marginLeft: 4 }}>{item.installs} installs</span>
              </div>
              <button style={{ background: "rgba(21,99,245,0.12)", border: "1px solid rgba(21,99,245,0.25)", borderRadius: 2, padding: "5px 12px", color: "#00D4FF", ...S.mono, fontSize: 11, cursor: "pointer" }}>Install</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SETTINGS PAGE ────────────────────────────────────────────────────────────

function SettingsPage() {
  const [tab, setTab] = useState("profile");
  const tabs = ["profile", "security", "notifications", "api", "billing"];
  return (
    <div style={{ display: "flex", gap: 20 }}>
      {/* Sidebar tabs */}
      <div style={{ ...S.card, padding: "12px 0", width: 180, flexShrink: 0, height: "fit-content" }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ width: "100%", textAlign: "left", padding: "10px 18px", background: tab === t ? "rgba(21,99,245,0.12)" : "none", borderLeft: tab === t ? "2px solid #1563F5" : "2px solid transparent", border: "none", color: tab === t ? "#00D4FF" : "rgba(168,200,255,0.5)", ...S.mono, fontSize: 12, cursor: "pointer", letterSpacing: "0.08em", textTransform: "capitalize", transition: "all 0.12s" }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      {/* Content */}
      <div style={{ flex: 1, ...S.card, padding: 28 }}>
        {tab === "profile" && (
          <div>
            <div style={{ ...S.display, fontSize: 16, fontWeight: 700, color: "#E2EDFF", marginBottom: 20 }}>Profile Settings</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, padding: 20, background: "rgba(21,99,245,0.06)", border: "1px solid rgba(21,99,245,0.12)", borderRadius: 4 }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#1563F5,#A78BFA)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: "#fff", flexShrink: 0 }}>SA</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#E2EDFF" }}>System Administrator</div>
                <div style={{ ...S.mono, fontSize: 11, color: "rgba(168,200,255,0.45)" }}>admin@sentinel-ai.gov · Role: SUPER_ADMIN</div>
              </div>
              <button style={{ marginLeft: "auto", border: "1px solid rgba(21,99,245,0.25)", background: "none", borderRadius: 3, padding: "7px 14px", color: "#00D4FF", fontSize: 12, cursor: "pointer" }}>Edit Photo</button>
            </div>
            {[{ label: "Full Name", val: "System Administrator" }, { label: "Email Address", val: "admin@sentinel-ai.gov" }, { label: "Organization", val: "Sentinel AI Corp" }, { label: "Department", val: "Platform Engineering" }].map(f => (
              <div key={f.label} style={{ marginBottom: 16 }}>
                <div style={{ ...S.label, marginBottom: 7 }}>{f.label}</div>
                <input defaultValue={f.val} style={{ width: "100%", background: "rgba(4,15,34,0.9)", border: "1px solid rgba(21,99,245,0.2)", borderRadius: 3, padding: "10px 14px", color: "#E2EDFF", ...S.mono, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
            <button style={{ background: "linear-gradient(135deg,#1563F5,#0A3FBF)", color: "#fff", border: "none", borderRadius: 3, padding: "11px 24px", fontSize: 13, fontWeight: 700, cursor: "pointer", ...S.display, letterSpacing: "0.08em", marginTop: 8 }}>Save Changes</button>
          </div>
        )}
        {tab === "security" && (
          <div>
            <div style={{ ...S.display, fontSize: 16, fontWeight: 700, color: "#E2EDFF", marginBottom: 20 }}>Security Settings</div>
            {[
              { label: "Two-Factor Authentication", desc: "Require MFA for all sign-ins", active: true },
              { label: "Session Timeout", desc: "Auto-logout after 30 minutes of inactivity", active: true },
              { label: "IP Allowlist", desc: "Restrict access to approved IP ranges only", active: false },
              { label: "Login Notifications", desc: "Email alert on every new device sign-in", active: true },
              { label: "Audit Trail Encryption", desc: "Encrypt all audit logs with FIPS 140-2 keys", active: true },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(21,99,245,0.08)" }}>
                <div>
                  <div style={{ fontSize: 13, color: "#E2EDFF", marginBottom: 3 }}>{s.label}</div>
                  <div style={{ fontSize: 11, color: "rgba(168,200,255,0.45)" }}>{s.desc}</div>
                </div>
                <div style={{ width: 40, height: 22, borderRadius: 11, background: s.active ? "#1563F5" : "rgba(21,99,245,0.15)", border: `1px solid ${s.active ? "rgba(21,99,245,0.5)" : "rgba(21,99,245,0.2)"}`, position: "relative", cursor: "pointer", transition: "all 0.2s" }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: s.active ? 20 : 2, transition: "left 0.2s" }} />
                </div>
              </div>
            ))}
          </div>
        )}
        {(tab === "notifications" || tab === "api" || tab === "billing") && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <Settings style={{ width: 48, height: 48, color: "rgba(21,99,245,0.3)", margin: "0 auto 16px" }} strokeWidth={1} />
            <div style={{ ...S.display, fontSize: 16, color: "rgba(168,200,255,0.4)", marginBottom: 8 }}>{tab.charAt(0).toUpperCase() + tab.slice(1)} Settings</div>
            <div style={{ ...S.mono, fontSize: 12, color: "rgba(168,200,255,0.25)" }}>Configuration panel coming soon.</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [root, setRoot] = useState<RootPage>("landing");
  if (root === "landing") return <LandingPage onLogin={() => setRoot("login")} />;
  if (root === "login") return <LoginPage onBack={() => setRoot("landing")} onSuccess={() => setRoot("app")} />;
  return <AppShell onLogout={() => setRoot("landing")} />;
}
