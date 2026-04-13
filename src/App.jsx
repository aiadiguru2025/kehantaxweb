import { useState, useEffect, useRef } from "react";

const SECTIONS = ["home", "services", "about", "process", "contact"];

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function RevealDiv({ children, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// --- Service Card ---
function ServiceCard({ icon, title, desc, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <RevealDiv delay={delay}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? "var(--accent)" : "var(--card-bg)",
          color: hovered ? "#fff" : "var(--text)",
          borderRadius: 18,
          padding: "40px 32px 36px",
          transition: "all 0.45s cubic-bezier(.22,1,.36,1)",
          cursor: "pointer",
          border: `1px solid ${hovered ? "var(--accent)" : "var(--border)"}`,
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          boxShadow: hovered ? "0 20px 50px rgba(15,60,40,0.13)" : "0 2px 12px rgba(0,0,0,0.04)",
          minHeight: 260,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ fontSize: 38, marginBottom: 18, transition: "transform 0.4s", transform: hovered ? "scale(1.15)" : "scale(1)" }}>{icon}</div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom: 10, letterSpacing: "-0.01em" }}>{title}</div>
        <div style={{ fontSize: 15, lineHeight: 1.65, opacity: 0.82, flex: 1 }}>{desc}</div>
      </div>
    </RevealDiv>
  );
}

// --- Stat ---
function Stat({ value, label, delay }) {
  return (
    <RevealDiv delay={delay} style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 52, fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 14, marginTop: 8, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.55, fontWeight: 500 }}>{label}</div>
    </RevealDiv>
  );
}

// --- Process Step ---
function ProcessStep({ num, title, desc, delay }) {
  return (
    <RevealDiv delay={delay} style={{ display: "flex", gap: 22, alignItems: "flex-start" }}>
      <div style={{
        minWidth: 52, height: 52, borderRadius: "50%", background: "var(--accent)", color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)",
        fontSize: 20, fontWeight: 800, flexShrink: 0,
      }}>{num}</div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 700, marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 15, lineHeight: 1.65, opacity: 0.7 }}>{desc}</div>
      </div>
    </RevealDiv>
  );
}

export default function KehanTax() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // track active section
      for (const id of [...SECTIONS].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 200) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{
      "--accent": "#1a6b47",
      "--accent-light": "#e8f5ee",
      "--accent-dark": "#0f3d2a",
      "--bg": "#faf9f6",
      "--card-bg": "#ffffff",
      "--text": "#1a1a1a",
      "--text-muted": "#6b6b6b",
      "--border": "#e8e6e1",
      "--font-display": "'Playfair Display', Georgia, serif",
      "--font-body": "'DM Sans', 'Segoe UI', sans-serif",
      fontFamily: "var(--font-body)",
      color: "var(--text)",
      background: "var(--bg)",
      minHeight: "100vh",
      overflowX: "hidden",
      lineHeight: 1.6,
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* ===== NAV ===== */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(250,249,246,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.4s ease",
        padding: scrolled ? "12px 0" : "20px 0",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("home")}>
            <div style={{
              width: 40, height: 40, borderRadius: 10, background: "var(--accent)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20,
            }}>K</div>
            <div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, letterSpacing: "-0.02em" }}>Kehan</span>
              <span style={{ fontWeight: 500, fontSize: 20, opacity: 0.55, marginLeft: 4 }}>Tax</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }} className="nav-desktop">
            {SECTIONS.map(s => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                style={{
                  background: activeSection === s ? "var(--accent-light)" : "transparent",
                  color: activeSection === s ? "var(--accent)" : "var(--text-muted)",
                  border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 14,
                  fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
                  transition: "all 0.25s",
                }}
              >{s}</button>
            ))}
            <button style={{
              background: "var(--accent)", color: "#fff", border: "none", borderRadius: 10,
              padding: "10px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer", marginLeft: 8,
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.target.style.transform = "scale(1.04)"; e.target.style.boxShadow = "0 8px 24px rgba(26,107,71,0.25)"; }}
              onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "none"; }}
            >Get Started</button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 8 }}
            className="nav-hamburger"
          >
            <div style={{ width: 24, height: 2, background: "var(--text)", marginBottom: 6, borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <div style={{ width: 24, height: 2, background: "var(--text)", marginBottom: 6, borderRadius: 2, opacity: menuOpen ? 0 : 1, transition: "opacity 0.2s" }} />
            <div style={{ width: 24, height: 2, background: "var(--text)", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{
            position: "absolute", top: "100%", left: 0, right: 0,
            background: "rgba(250,249,246,0.98)", backdropFilter: "blur(20px)",
            padding: "16px 28px 24px", borderBottom: "1px solid var(--border)",
            display: "flex", flexDirection: "column", gap: 4,
          }}>
            {SECTIONS.map(s => (
              <button key={s} onClick={() => scrollTo(s)} style={{
                background: "none", border: "none", padding: "12px 0", fontSize: 16, fontWeight: 600,
                textTransform: "capitalize", textAlign: "left", cursor: "pointer", color: "var(--text)",
              }}>{s}</button>
            ))}
          </div>
        )}
      </nav>

      {/* ===== HERO ===== */}
      <section id="home" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden", padding: "120px 28px 80px",
      }}>
        {/* Background Pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.035,
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--accent) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }} />
        <div style={{
          position: "absolute", top: -200, right: -200, width: 600, height: 600,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(26,107,71,0.08) 0%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute", bottom: -100, left: -100, width: 400, height: 400,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(26,107,71,0.05) 0%, transparent 70%)",
        }} />

        <div style={{ maxWidth: 900, textAlign: "center", position: "relative", zIndex: 1 }}>
          <RevealDiv>
            <div style={{
              display: "inline-block", background: "var(--accent-light)", color: "var(--accent)",
              padding: "6px 18px", borderRadius: 20, fontSize: 13, fontWeight: 600,
              letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 28,
            }}>Trusted Tax & Accounting Professionals</div>
          </RevealDiv>
          <RevealDiv delay={0.1}>
            <h1 style={{
              fontFamily: "var(--font-display)", fontSize: "clamp(40px, 7vw, 76px)", fontWeight: 800,
              lineHeight: 1.08, letterSpacing: "-0.03em", margin: "0 0 24px",
              background: "linear-gradient(135deg, var(--text) 0%, var(--accent-dark) 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Your Financial Future,{" "}
              <span style={{ background: "linear-gradient(135deg, var(--accent) 0%, #2a9d6a 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Simplified.
              </span>
            </h1>
          </RevealDiv>
          <RevealDiv delay={0.2}>
            <p style={{ fontSize: "clamp(17px, 2.2vw, 21px)", lineHeight: 1.65, color: "var(--text-muted)", maxWidth: 620, margin: "0 auto 40px" }}>
              Expert tax preparation, strategic planning, and year-round accounting services tailored to help individuals and businesses thrive.
            </p>
          </RevealDiv>
          <RevealDiv delay={0.3}>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => scrollTo("contact")} style={{
                background: "var(--accent)", color: "#fff", border: "none", borderRadius: 12,
                padding: "16px 36px", fontSize: 16, fontWeight: 600, cursor: "pointer",
                transition: "all 0.3s", boxShadow: "0 4px 20px rgba(26,107,71,0.25)",
              }}
                onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(26,107,71,0.35)"; }}
                onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 20px rgba(26,107,71,0.25)"; }}
              >
                Schedule Consultation
              </button>
              <button onClick={() => scrollTo("services")} style={{
                background: "transparent", color: "var(--text)", border: "2px solid var(--border)",
                borderRadius: 12, padding: "14px 32px", fontSize: 16, fontWeight: 600,
                cursor: "pointer", transition: "all 0.3s",
              }}
                onMouseEnter={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.color = "var(--accent)"; }}
                onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--text)"; }}
              >
                Our Services
              </button>
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section style={{ background: "#fff", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "52px 28px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 32 }}>
          <Stat value="15+" label="Years Experience" delay={0} />
          <Stat value="2K+" label="Returns Filed" delay={0.1} />
          <Stat value="98%" label="Client Retention" delay={0.2} />
          <Stat value="$3M+" label="Refunds Secured" delay={0.3} />
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" style={{ padding: "100px 28px", maxWidth: 1200, margin: "0 auto" }}>
        <RevealDiv>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 12 }}>What We Offer</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, letterSpacing: "-0.02em", margin: 0 }}>
              Comprehensive Tax Solutions
            </h2>
          </div>
        </RevealDiv>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          <ServiceCard icon="📋" title="Individual Tax Preparation" desc="Personalized federal and state tax filing with meticulous attention to deductions and credits you deserve." delay={0.05} />
          <ServiceCard icon="🏢" title="Business Tax Services" desc="Strategic tax solutions for LLCs, S-Corps, partnerships, and corporations — structured for maximum benefit." delay={0.12} />
          <ServiceCard icon="📊" title="Bookkeeping & Accounting" desc="Year-round financial record keeping, reconciliations, and reporting so you always know where you stand." delay={0.19} />
          <ServiceCard icon="🔮" title="Tax Planning & Strategy" desc="Proactive planning to minimize future tax liability and align your financial decisions with long-term goals." delay={0.26} />
          <ServiceCard icon="🛡️" title="IRS Representation" desc="Audit support and IRS correspondence handled professionally — we stand between you and the IRS." delay={0.33} />
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" style={{ background: "var(--accent-dark)", color: "#fff", padding: "100px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.06,
          backgroundImage: `radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }} />
        <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 60, alignItems: "center" }}>
            <RevealDiv>
              <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6bcf9a", marginBottom: 12 }}>About Kehan Tax</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px, 4.5vw, 44px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, margin: "0 0 20px" }}>
                Built on Trust. Driven by Expertise.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, opacity: 0.8, marginBottom: 16 }}>
                At Kehan Tax, we believe everyone deserves access to expert financial guidance. Our team of certified professionals combines deep technical knowledge with a genuine commitment to your financial success.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.75, opacity: 0.8 }}>
                Whether you're an individual navigating complex deductions or a business owner planning for growth, we provide the personalized attention and strategic insight that makes a real difference.
              </p>
            </RevealDiv>
            <RevealDiv delay={0.15}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { icon: "✓", text: "IRS Certified Preparers" },
                  { icon: "✓", text: "Year-Round Support" },
                  { icon: "✓", text: "Maximum Refund Guarantee" },
                  { icon: "✓", text: "Secure Client Portal" },
                  { icon: "✓", text: "Transparent Pricing" },
                  { icon: "✓", text: "Fast Turnaround" },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "16px 18px",
                    display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 500,
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}>
                    <span style={{ color: "#6bcf9a", fontSize: 16, fontWeight: 700 }}>{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </RevealDiv>
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section id="process" style={{ padding: "100px 28px", maxWidth: 800, margin: "0 auto" }}>
        <RevealDiv>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 12 }}>How It Works</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, letterSpacing: "-0.02em", margin: 0 }}>
              Simple. Seamless. Stress-Free.
            </h2>
          </div>
        </RevealDiv>
        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <ProcessStep num="1" title="Book Your Consultation" desc="Schedule a free consultation online or by phone. We'll discuss your tax situation and outline a personalized plan." delay={0.05} />
          <ProcessStep num="2" title="Upload Your Documents" desc="Securely share your tax documents through our encrypted client portal — no office visit required." delay={0.15} />
          <ProcessStep num="3" title="Expert Preparation" desc="Our certified professionals prepare your return with meticulous care, maximizing every eligible deduction and credit." delay={0.25} />
          <ProcessStep num="4" title="Review & File" desc="Review your completed return, ask any questions, and we'll e-file for the fastest possible refund." delay={0.35} />
        </div>

        <RevealDiv delay={0.45}>
          <div style={{
            marginTop: 52, background: "var(--accent-light)", borderRadius: 18,
            padding: "32px 36px", display: "flex", flexWrap: "wrap", gap: 20,
            alignItems: "center", justifyContent: "space-between",
            border: "1px solid rgba(26,107,71,0.15)",
          }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom: 6 }}>
                Ready to Upload Your Documents?
              </div>
              <div style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.6 }}>
                Use our secure TitanFile portal — encrypted, safe, and no office visit needed.
              </div>
            </div>
            <a
              href="https://us.titanfile.com/login/?next=/channels/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                background: "var(--accent)", color: "#fff", borderRadius: 12,
                padding: "14px 28px", fontSize: 15, fontWeight: 600,
                textDecoration: "none", transition: "all 0.3s",
                boxShadow: "0 4px 16px rgba(26,107,71,0.25)", whiteSpace: "nowrap",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--accent-dark)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              🔒 Upload Documents Securely
            </a>
          </div>
        </RevealDiv>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" style={{ background: "#fff", padding: "90px 28px", borderTop: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <RevealDiv>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 12 }}>Testimonials</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px, 4.5vw, 44px)", fontWeight: 800, letterSpacing: "-0.02em", margin: 0 }}>
                What Our Clients Say
              </h2>
            </div>
          </RevealDiv>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {[
              { name: "Sarah M.", role: "Small Business Owner", text: "Kehan Tax transformed how I approach my business finances. Their strategic planning saved me thousands — I wish I'd found them sooner." },
              { name: "James R.", role: "Freelance Consultant", text: "Filing taxes used to be my most dreaded task. Now it's completely hands-off. The portal is incredibly easy, and the team is always available." },
              { name: "Linda & Tom K.", role: "Homeowners", text: "We've been with Kehan Tax for years. Their attention to detail consistently gets us the maximum refund. Truly trustworthy professionals." },
            ].map((t, i) => (
              <RevealDiv key={i} delay={i * 0.1}>
                <div style={{
                  background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 18,
                  padding: "36px 30px", height: "100%", display: "flex", flexDirection: "column",
                }}>
                  <div style={{ display: "flex", gap: 3, marginBottom: 18 }}>
                    {[...Array(5)].map((_, j) => <span key={j} style={{ color: "#f5b731", fontSize: 18 }}>★</span>)}
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, flex: 1, margin: "0 0 22px", color: "var(--text-muted)" }}>"{t.text}"</p>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{t.role}</div>
                  </div>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" style={{ padding: "100px 28px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 48 }}>
          <RevealDiv>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 12 }}>Get In Touch</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px, 4.5vw, 44px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 18px" }}>
              Ready to Take Control of Your Taxes?
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--text-muted)", marginBottom: 32 }}>
              Whether you need help with this year's return or want to build a long-term tax strategy, we're here for you. Reach out today for a free, no-obligation consultation.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                { icon: "📍", label: "Visit Us", value: "868 Sycamore Dr, Lansdale, PA 19446" },
                { icon: "📞", label: "Call Us", value: "215-253-7949" },
                { icon: "✉️", label: "Email Us", value: "shawn@kehantax.com" },
                { icon: "🕐", label: "Hours", value: "Mon–Fri: 9AM–6PM | Sat: 10AM–2PM" },
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, background: "var(--accent-light)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0,
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 2 }}>{c.label}</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://us.titanfile.com/login/?next=/channels/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                background: "var(--accent-light)", color: "var(--accent)",
                border: "1.5px solid rgba(26,107,71,0.2)", borderRadius: 12,
                padding: "14px 24px", fontSize: 15, fontWeight: 600,
                textDecoration: "none", transition: "all 0.3s", marginTop: 8,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--accent-light)"; e.currentTarget.style.color = "var(--accent)"; }}
            >
              🔒 Securely Upload Tax Documents via TitanFile
            </a>
          </RevealDiv>

          <RevealDiv delay={0.15}>
            <div style={{
              background: "#fff", border: "1px solid var(--border)", borderRadius: 20,
              padding: "40px 36px", boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
            }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, margin: "0 0 24px" }}>Send a Message</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <input placeholder="First Name" style={inputStyle} />
                  <input placeholder="Last Name" style={inputStyle} />
                </div>
                <input placeholder="Email Address" type="email" style={inputStyle} />
                <input placeholder="Phone Number" type="tel" style={inputStyle} />
                <select style={{ ...inputStyle, color: "var(--text-muted)" }}>
                  <option>Select a Service</option>
                  <option>Individual Tax Prep</option>
                  <option>Business Tax Services</option>
                  <option>Tax Planning</option>
                  <option>Bookkeeping</option>
                  <option>IRS Representation</option>
                  <option>Payroll</option>
                </select>
                <textarea placeholder="Tell us about your needs..." rows={4} style={{ ...inputStyle, resize: "vertical" }} />
                <button style={{
                  background: "var(--accent)", color: "#fff", border: "none", borderRadius: 12,
                  padding: "16px", fontSize: 16, fontWeight: 600, cursor: "pointer",
                  transition: "all 0.3s", boxShadow: "0 4px 16px rgba(26,107,71,0.2)",
                }}
                  onMouseEnter={e => { e.target.style.background = "var(--accent-dark)"; }}
                  onMouseLeave={e => { e.target.style.background = "var(--accent)"; }}
                >
                  Book Free Consultation →
                </button>
              </div>
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section style={{
        background: "var(--accent)", color: "#fff", padding: "72px 28px", textAlign: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.08,
          backgroundImage: `radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <RevealDiv>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 800, margin: "0 0 14px", letterSpacing: "-0.02em" }}>
              Tax Season Doesn't Have to Be Stressful
            </h2>
          </RevealDiv>
          <RevealDiv delay={0.1}>
            <p style={{ fontSize: 17, opacity: 0.85, maxWidth: 540, margin: "0 auto 28px" }}>
              Let our experts handle the numbers while you focus on what matters most.
            </p>
          </RevealDiv>
          <RevealDiv delay={0.2}>
            <button onClick={() => scrollTo("contact")} style={{
              background: "#fff", color: "var(--accent)", border: "none", borderRadius: 12,
              padding: "16px 36px", fontSize: 16, fontWeight: 700, cursor: "pointer",
              transition: "transform 0.2s",
            }}
              onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.target.style.transform = "scale(1)"}
            >
              Get Started Today
            </button>
          </RevealDiv>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{ background: "var(--accent-dark)", color: "#fff", padding: "60px 28px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8, background: "rgba(255,255,255,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18,
                }}>K</div>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>Kehan Tax</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, opacity: 0.6, maxWidth: 260 }}>
                Professional tax preparation and accounting services you can trust. Your financial success is our mission.
              </p>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.5 }}>Services</div>
              {["Tax Preparation", "Business Taxes", "Bookkeeping", "Tax Planning", "IRS Help"].map(s => (
                <div key={s} style={{ fontSize: 14, marginBottom: 10, opacity: 0.7, cursor: "pointer" }}>{s}</div>
              ))}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.5 }}>Company</div>
              {[
                { label: "About Us", href: "#about" },
                { label: "Our Process", href: "#process" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Careers", href: "mailto:shawn@kehantax.com?subject=Careers" },
                { label: "Privacy Policy", href: "#privacy" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={href.startsWith("#") && !["#privacy", "#testimonials"].includes(href) ? (e) => { e.preventDefault(); scrollTo(href.slice(1)); } : undefined}
                  style={{ display: "block", fontSize: 14, marginBottom: 10, opacity: 0.7, cursor: "pointer", color: "#fff", textDecoration: "none", transition: "opacity 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "0.7"}
                >{label}</a>
              ))}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.5 }}>Connect</div>
              <div style={{ fontSize: 14, opacity: 0.7, lineHeight: 1.8 }}>
                shawn@kehantax.com<br />
                215-253-7949<br />
                868 Sycamore Dr, Lansdale, PA 19446
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ fontSize: 13, opacity: 0.4 }}>© 2026 Kehan Tax. All rights reserved.</div>
            <div style={{ fontSize: 13, opacity: 0.4 }}>Designed with care for our clients.</div>
          </div>
        </div>
      </footer>

      {/* ===== RESPONSIVE STYLES ===== */}
      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
        @media (min-width: 769px) {
          .nav-hamburger { display: none !important; }
        }
        input:focus, textarea:focus, select:focus {
          outline: none;
          border-color: var(--accent) !important;
          box-shadow: 0 0 0 3px rgba(26,107,71,0.1);
        }
        ::selection {
          background: var(--accent);
          color: #fff;
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: 10,
  border: "1.5px solid #e0ddd7",
  fontSize: 15,
  fontFamily: "inherit",
  background: "#faf9f6",
  transition: "border-color 0.25s, box-shadow 0.25s",
  color: "#1a1a1a",
};
