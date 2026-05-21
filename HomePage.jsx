import { useMemo } from "react";

const features = [
  { icon: "📋", title: "Online Check-In", desc: "Skip the queue entirely" },
  { icon: "🔐", title: "Digital Room Key", desc: "QR-based contactless entry" },
  { icon: "🧾", title: "Express Check-Out", desc: "One-tap invoice generation" },
  { icon: "🔔", title: "Live Alerts", desc: "Real-time booking updates" },
];

export default function HomePage({ user, onNavigate = () => {}, onLogin = () => {}, onBook = () => {} }) {
  const actionButton = useMemo(() => {
    if (user) {
      return {
        label: "Go to Dashboard",
        action: () => onNavigate("dashboard"),
        style: { background: "#c9a84c", color: "#081117" },
      };
    }
    return {
      label: "Start Check-In",
      action: onLogin,
      style: { background: "#c9a84c", color: "#081117" },
    };
  }, [user, onLogin, onNavigate]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, background: "radial-gradient(ellipse at 40% 0%,rgba(201,168,76,.06) 0%,transparent 60%)" }}>
      <div style={{ textAlign: "center", maxWidth: 720, width: "100%" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(201,168,76,.09)", border: "1px solid rgba(201,168,76,.26)", padding: "6px 18px", borderRadius: 20, marginBottom: 24, fontSize: 12.5, color: "#d8c79e" }}>
          <span>✦ SELF-SERVICE · SMART · SEAMLESS</span>
        </div>
        <h1 style={{ fontSize: "clamp(32px,5vw,56px)", lineHeight: 1.05, color: "#f5f0e8", marginBottom: 18 }}>
          Hotel Check-In &<br />
          <span style={{ color: "#c9a84c" }}>Check-Out Portal</span>
        </h1>
        <p style={{ color: "#b6bccf", fontSize: 17, lineHeight: 1.8, maxWidth: 600, margin: "0 auto 34px" }}>
          Check in digitally, get your room key instantly, and enjoy a fully seamless stay.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
          <button onClick={actionButton.action} style={{ border: "none", borderRadius: 10, padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 12px 24px rgba(201,168,76,.18)", ...actionButton.style }}>
            {actionButton.label}
          </button>
          <button onClick={onLogin} style={{ border: "1.5px solid #c9a84c", borderRadius: 10, padding: "14px 32px", fontSize: 15, color: "#c9a84c", background: "transparent", cursor: "pointer" }}>
            Admin Login
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 16 }}>
          {features.map((feature) => (
            <div key={feature.title} style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(201,168,76,.18)", borderRadius: 14, padding: 18, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ fontSize: 22 }}>{feature.icon}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#f5f0e8" }}>{feature.title}</div>
                <div style={{ fontSize: 12.5, color: "#9aa3bc", marginTop: 4 }}>{feature.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
