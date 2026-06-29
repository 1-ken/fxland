"use client";
import { useState, useEffect } from "react";

const TEAL = "#114C5A";
const TEAL_DARK = "#0B3D48";
const MINT = "#D9E8E2";

const NAV_LINKS = ["Features", "How It Works", "Pricing"];

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  bolt: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D9E8E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  target: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D9E8E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  ),
  bell: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D9E8E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  globe: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D9E8E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
};

const FEATURES = [
  { iconKey: "bolt", title: "Real-time FX Tracking", desc: "Monitor live currency rates across 150+ pairs with millisecond precision." },
  { iconKey: "target", title: "Custom Price Alerts", desc: "Set exact rate thresholds and trigger conditions that match your strategy." },
  { iconKey: "bell", title: "Instant Notifications", desc: "Receive alerts via email or push the moment your target is hit." },
  { iconKey: "globe", title: "Multi-currency Watchlists", desc: "Organise any number of pairs into personal watchlists for quick access." },
];

const STEPS = [
  { n: "01", title: "Create Alert", desc: "Pick a currency pair and define your trigger condition." },
  { n: "02", title: "Set Your Target", desc: "Enter the exact rate or percentage move you want to track." },
  { n: "03", title: "Get Notified", desc: "We ping you the instant the market reaches your level." },
];

const TESTIMONIALS = [
  { quote: "I finally stopped missing breakout moves in EUR/USD. FX Alert is a game-changer.", name: "Sarah K.", role: "Retail Trader" },
  { quote: "Set it and forget it. I get pinged exactly when I need to act — nothing more, nothing less.", name: "James O.", role: "Portfolio Manager" },
  { quote: "The cleanest FX alert tool I've ever used. Stripe-level UX for trading.", name: "Amara N.", role: "Forex Analyst" },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "var(--font-geist-sans), sans-serif", color: "#1a1a1a" }}>

      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          background: scrolled ? TEAL : "transparent",
          transition: "background 0.3s",
          borderBottom: scrolled ? `1px solid ${TEAL_DARK}` : "none",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: scrolled ? MINT : MINT, fontWeight: 700, fontSize: 22, letterSpacing: "-0.5px" }}>
            FX<span style={{ color: scrolled ? "white" : "white" }}>Alert</span>
          </span>

          {/* desktop links */}
          <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="nav-desktop">
            {NAV_LINKS.map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none", fontSize: 15, fontWeight: 500 }}
                onMouseEnter={e => (e.currentTarget.style.color = MINT)}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
              >{l}</a>
            ))}
            <a href="#cta"
              style={{ background: MINT, color: TEAL, padding: "8px 20px", borderRadius: 8, fontWeight: 600, fontSize: 14, textDecoration: "none", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = TEAL; }}
              onMouseLeave={e => { e.currentTarget.style.background = MINT; e.currentTarget.style.color = TEAL; }}
            >Get Started</a>
          </div>

          {/* mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "white", fontSize: 24 }}
            className="nav-mobile-btn"
          >☰</button>
        </div>

        {/* mobile menu */}
        {menuOpen && (
          <div style={{ background: TEAL, padding: "16px 24px", display: "flex", flexDirection: "column", gap: 16 }} className="nav-mobile-menu">
            {NAV_LINKS.map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} onClick={() => setMenuOpen(false)}
                style={{ color: MINT, textDecoration: "none", fontWeight: 500, fontSize: 16 }}
              >{l}</a>
            ))}
            <a href="#cta" onClick={() => setMenuOpen(false)}
              style={{ background: MINT, color: TEAL, padding: "10px 20px", borderRadius: 8, fontWeight: 600, textAlign: "center", textDecoration: "none" }}
            >Get Started</a>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section style={{ background: `linear-gradient(135deg, ${TEAL} 0%, ${TEAL_DARK} 100%)`, minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 24px 80px", position: "relative", overflow: "hidden" }}>
        {/* decorative wave lines */}
        <svg style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.07 }} viewBox="0 0 1440 200" preserveAspectRatio="none" height={200}>
          <path d="M0,100 C360,180 720,20 1080,100 C1260,140 1380,60 1440,80 L1440,200 L0,200 Z" fill={MINT} />
        </svg>

        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", width: "100%" }} className="hero-grid">
          <div>
            <span style={{ background: "rgba(217,232,226,0.15)", color: MINT, padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>
              Real-time FX Alerts
            </span>
            <h1 style={{ color: "white", fontSize: "clamp(36px, 5vw, 58px)", fontWeight: 800, lineHeight: 1.1, margin: "20px 0 20px", letterSpacing: "-1px" }}>
              Never Miss a<br />Currency Move Again
            </h1>
            <p style={{ color: "rgba(217,232,226,0.85)", fontSize: 18, lineHeight: 1.7, maxWidth: 480, marginBottom: 36 }}>
              Real-time FX alerts that notify you instantly when markets hit your target. Built for traders who can't afford to blink.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="#cta" style={{ background: MINT, color: TEAL, padding: "14px 28px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
              >Start for Free →</a>
              <a href="#how-it-works" style={{ border: `2px solid ${MINT}`, color: MINT, padding: "14px 28px", borderRadius: 10, fontWeight: 600, fontSize: 16, textDecoration: "none", background: "transparent", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(217,232,226,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
              >See How It Works</a>
            </div>
          </div>

          {/* Dashboard mockup */}
          <div style={{ background: MINT, borderRadius: 20, padding: 24, boxShadow: `0 24px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.1)` }} className="hero-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontWeight: 700, color: TEAL, fontSize: 15 }}>My Watchlist</span>
              <span style={{ background: TEAL, color: "white", borderRadius: 20, padding: "3px 12px", fontSize: 12, fontWeight: 600 }}>● Live</span>
            </div>
            {[
              { pair: "EUR/USD", rate: "1.0842", change: "+0.15%", up: true, target: "1.0900" },
              { pair: "GBP/JPY", rate: "192.34", change: "-0.28%", up: false, target: "193.00" },
              { pair: "USD/CHF", rate: "0.8971", change: "+0.07%", up: true, target: "0.9000" },
            ].map(r => (
              <div key={r.pair} style={{ background: "white", borderRadius: 12, padding: "14px 16px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center", border: `1px solid ${MINT}` }}>
                <div>
                  <div style={{ fontWeight: 700, color: TEAL, fontSize: 15 }}>{r.pair}</div>
                  <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>Target: {r.target}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#1a1a1a" }}>{r.rate}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: r.up ? "#16a34a" : "#dc2626" }}>{r.change}</div>
                </div>
              </div>
            ))}
            {/* alert notification */}
            <div style={{ background: TEAL, borderRadius: 12, padding: "12px 16px", display: "flex", gap: 12, alignItems: "center", marginTop: 4 }}>
              <span style={{ display: "flex", alignItems: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D9E8E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </span>
              <div>
                <div style={{ color: "white", fontWeight: 600, fontSize: 14 }}>Alert Triggered</div>
                <div style={{ color: MINT, fontSize: 12 }}>EUR/USD hit 1.0842 — your target was 1.0840</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ background: MINT, padding: "96px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ color: TEAL, fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: 2 }}>What You Get</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: TEAL, marginTop: 8, letterSpacing: "-0.5px" }}>Everything you need to trade smarter</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {FEATURES.map(f => (
              <div key={f.title}
                style={{ background: "white", borderRadius: 16, padding: 28, border: `1px solid rgba(17,76,90,0.12)`, transition: "all 0.25s", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 40px rgba(17,76,90,0.15)`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 14, background: TEAL, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  {FEATURE_ICONS[f.iconKey]}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 18, color: TEAL, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: "#4a6670", fontSize: 15, lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ background: "white", padding: "96px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <span style={{ color: TEAL, fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: 2 }}>Simple Process</span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: TEAL, margin: "8px 0 56px", letterSpacing: "-0.5px" }}>Up and running in 3 steps</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, position: "relative" }} className="steps-grid">
            {STEPS.map((s, i) => (
              <div key={s.n} style={{ padding: "0 24px", position: "relative" }}>
                {i < STEPS.length - 1 && (
                  <div style={{ position: "absolute", top: 28, left: "calc(50% + 28px)", right: "-50%", height: 2, background: `linear-gradient(90deg, ${TEAL}, ${MINT})` }} className="step-connector" />
                )}
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: TEAL, color: MINT, fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  {s.n}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 19, color: TEAL, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: "#4a6670", fontSize: 15, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT PREVIEW ── */}
      <section style={{ background: `linear-gradient(180deg, ${MINT} 0%, white 100%)`, padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="preview-grid">
          {/* glassmorphism card stack */}
          <div style={{ position: "relative", height: 380 }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 40, background: "rgba(217,232,226,0.6)", backdropFilter: "blur(12px)", border: `1px solid rgba(17,76,90,0.2)`, borderRadius: 20, padding: 28, boxShadow: "0 8px 32px rgba(17,76,90,0.1)" }}>
              <div style={{ fontWeight: 700, color: TEAL, marginBottom: 16, fontSize: 15 }}>Alert Dashboard</div>
              {["EUR/USD — Target 1.0900", "USD/JPY — Target 148.50", "GBP/USD — Target 1.2600"].map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 2 ? `1px solid rgba(17,76,90,0.1)` : "none" }}>
                  <span style={{ color: TEAL, fontWeight: 500, fontSize: 14 }}>{item}</span>
                  <span style={{ background: TEAL, color: MINT, borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 600 }}>Active</span>
                </div>
              ))}
            </div>
            <div style={{ position: "absolute", bottom: 0, left: 40, right: 0, background: "rgba(17,76,90,0.9)", backdropFilter: "blur(16px)", border: `1px solid rgba(217,232,226,0.2)`, borderRadius: 20, padding: 24, boxShadow: "0 16px 48px rgba(17,76,90,0.25)" }}>
              <div style={{ color: MINT, fontWeight: 700, marginBottom: 12, fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D9E8E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
                </svg>
                Today's Hits
              </div>
              <div style={{ display: "flex", gap: 16 }}>
                {[{ label: "Alerts Fired", val: "4" }, { label: "Pairs Tracked", val: "12" }, { label: "Accuracy", val: "100%" }].map(s => (
                  <div key={s.label} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ color: "white", fontWeight: 800, fontSize: 24 }}>{s.val}</div>
                    <div style={{ color: "rgba(217,232,226,0.7)", fontSize: 12 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <span style={{ color: TEAL, fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: 2 }}>Product</span>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 800, color: TEAL, margin: "8px 0 16px", letterSpacing: "-0.5px" }}>A command center for your FX strategy</h2>
            <p style={{ color: "#4a6670", fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
              One clean dashboard shows every alert, every tracked pair, and every trigger — all live, all yours.
            </p>
            {["No more chart-watching", "Unlimited alerts on any plan", "Works while you sleep"].map(p => (
              <div key={p} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                <span style={{ color: TEAL, fontSize: 18 }}>✓</span>
                <span style={{ color: "#334", fontSize: 15, fontWeight: 500 }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: TEAL, padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ color: MINT, fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: 2 }}>Trusted By Traders</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: "white", marginTop: 8, letterSpacing: "-0.5px" }}>What our users say</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background: "white", borderRadius: 16, padding: 28 }}>
                <div style={{ color: "#f59e0b", fontSize: 18, marginBottom: 14 }}>★★★★★</div>
                <p style={{ color: "#1a1a1a", fontSize: 16, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>"{t.quote}"</p>
                <div>
                  <div style={{ fontWeight: 700, color: TEAL }}>{t.name}</div>
                  <div style={{ color: "#666", fontSize: 13 }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section id="cta" style={{ background: `linear-gradient(135deg, ${MINT} 0%, ${TEAL} 100%)`, padding: "96px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "white", marginBottom: 16, letterSpacing: "-1px" }}>
            Start tracking smarter with FX Alert today
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 18, marginBottom: 36 }}>
            Join thousands of traders who never miss a level. Free to start, no card needed.
          </p>
          <a href="#"
            style={{ display: "inline-block", background: TEAL, color: "white", padding: "16px 36px", borderRadius: 12, fontWeight: 700, fontSize: 17, textDecoration: "none", transition: "all 0.2s", boxShadow: `0 4px 20px rgba(17,76,90,0.4)` }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = `0 8px 32px rgba(17,76,90,0.5)`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = `0 4px 20px rgba(17,76,90,0.4)`; }}
          >Create Your Free Account →</a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: TEAL_DARK, padding: "48px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 32 }}>
          <div>
            <div style={{ color: MINT, fontWeight: 700, fontSize: 20, marginBottom: 8 }}>FX<span style={{ color: "white" }}>Alert</span></div>
            <p style={{ color: "rgba(217,232,226,0.6)", fontSize: 14, maxWidth: 240, lineHeight: 1.6 }}>Real-time currency alerts for modern traders.</p>
          </div>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            {[["Product", "Features", "Pricing", "Changelog"], ["Company", "About", "Blog", "Careers"], ["Legal", "Privacy", "Terms", "Cookies"]].map(([heading, ...links]) => (
              <div key={heading}>
                <div style={{ color: MINT, fontWeight: 600, fontSize: 14, marginBottom: 12 }}>{heading}</div>
                {links.map(l => (
                  <div key={l}>
                    <a href="#" style={{ color: "rgba(217,232,226,0.55)", fontSize: 14, textDecoration: "none", display: "block", marginBottom: 8, transition: "color 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = MINT)}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(217,232,226,0.55)")}
                    >{l}</a>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ maxWidth: 1200, margin: "32px auto 0", paddingTop: 24, borderTop: "1px solid rgba(217,232,226,0.1)", color: "rgba(217,232,226,0.4)", fontSize: 13, textAlign: "center" }}>
          © {new Date().getFullYear()} FX Alert. All rights reserved.
        </div>
      </footer>

      {/* ── RESPONSIVE STYLES ── */}
      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-card { display: none; }
          .preview-grid { grid-template-columns: 1fr !important; }
          .steps-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .step-connector { display: none; }
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </div>
  );
}
