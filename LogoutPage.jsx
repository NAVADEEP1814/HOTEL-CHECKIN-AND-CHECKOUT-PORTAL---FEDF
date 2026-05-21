export default function LogoutPage({ onLogout = () => {}, onCancel = () => {} }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "radial-gradient(ellipse at 40% 0%,rgba(201,168,76,.06) 0%,transparent 60%)" }}>
      <div style={{ width: "100%", maxWidth: 420, textAlign: "center", padding: 28, background: "rgba(15,24,46,.95)", borderRadius: 20, border: "1px solid rgba(201,168,76,.18)", boxShadow: "0 24px 60px rgba(0,0,0,.35)" }}>
        <div style={{ fontSize: 42, marginBottom: 14 }}>👋</div>
        <h2 style={{ fontSize: 28, color: "#c9a84c", margin: 0 }}>Ready to Sign Out?</h2>
        <p style={{ color: "#9aa3bc", marginTop: 12, lineHeight: 1.7 }}>
          You can safely log out and protect your session. Come back anytime to continue your booking.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 26, flexWrap: "wrap" }}>
          <button onClick={onLogout} style={{ border: "none", borderRadius: 12, padding: "12px 26px", background: "#c9a84c", color: "#081117", fontWeight: 700, cursor: "pointer" }}>
            Log Out
          </button>
          <button onClick={onCancel} style={{ border: "1px solid rgba(201,168,76,.18)", borderRadius: 12, padding: "12px 26px", background: "transparent", color: "#d8d1c8", cursor: "pointer" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
