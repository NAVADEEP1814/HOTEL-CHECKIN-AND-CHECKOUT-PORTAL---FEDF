import { useState, useMemo } from "react";

const registerSteps = ["Personal Details", "Set Password", "Confirm & Create"];
const strengthText = ["","Weak","Fair","Good","Strong"];
const strengthColors = ["transparent","#e05252","#f5a623","#3ecf8e","#c9a84c"];

export default function LoginPage({ onSignIn = () => {}, onRegisterSuccess = () => {}, onBack = () => {} }) {
  const [mode, setMode] = useState("login");
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const passwordStrength = useMemo(() => {
    let score = 0;
    if (form.password.length >= 8) score++;
    if (/[A-Z]/.test(form.password)) score++;
    if (/[0-9]/.test(form.password)) score++;
    if (/[^A-Za-z0-9]/.test(form.password)) score++;
    return score;
  }, [form.password]);

  const validate = () => {
    const next = {};
    if (mode === "login") {
      if (!form.email.trim()) next.email = "Email required";
      if (!form.password) next.password = "Password required";
    } else {
      if (step === 0) {
        if (!form.name.trim() || form.name.trim().split(" ").length < 2) next.name = "Enter full name";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Valid email required";
        if (!/^[6-9]\d{9}$/.test(form.phone)) next.phone = "Valid 10-digit mobile required";
      }
      if (step === 1) {
        if (passwordStrength < 2) next.password = "Strong password required";
        if (form.password !== form.confirm) next.confirm = "Passwords do not match";
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleLogin = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignIn({ email: form.email, password: form.password });
    }, 700);
  };

  const handleRegister = () => {
    if (!validate()) return;
    if (step < 2) {
      setStep((curr) => curr + 1);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onRegisterSuccess({ name: form.name, email: form.email, phone: form.phone });
    }, 900);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "radial-gradient(ellipse at 40% 0%,rgba(201,168,76,.06) 0%,transparent 60%)" }}>
      <div style={{ width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 42, marginBottom: 8 }}>🏨</div>
          <h2 style={{ fontSize: 32, color: "#c9a84c", margin: 0 }}>LUXE STAY</h2>
          <p style={{ color: "#9aa3bc", fontSize: 13, marginTop: 6 }}>Hotels & Resorts</p>
        </div>

        <div style={{ background: "rgba(15,24,46,.94)", border: "1px solid rgba(201,168,76,.18)", borderRadius: 20, padding: 28, boxShadow: "0 24px 60px rgba(0,0,0,.45)" }}>
          <div style={{ display: "flex", gap: 6, background: "rgba(255,255,255,.04)", borderRadius: 12, padding: 6, marginBottom: 22 }}>
            {['login', 'register'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => { setMode(option); setStep(0); setErrors({}); setForm({ name: '', email: '', phone: '', password: '', confirm: '' }); }}
                style={{
                  flex: 1,
                  padding: 12,
                  border: 'none',
                  borderRadius: 10,
                  cursor: 'pointer',
                  fontWeight: 700,
                  background: mode === option ? '#c9a84c' : 'transparent',
                  color: mode === option ? '#081117' : '#9aa3bc',
                }}
              >
                {option === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          {mode === 'register' && (
            <div style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'space-between', fontSize: 11, color: '#9aa3bc' }}>
                {registerSteps.map((label, index) => (
                  <div key={label} style={{ flex: 1, textAlign: index === 0 ? 'left' : index === registerSteps.length - 1 ? 'right' : 'center', fontWeight: step === index ? 700 : 400, color: step === index ? '#c9a84c' : '#9aa3bc' }}>{label}</div>
                ))}
              </div>
            </div>
          )}

          {mode === 'login' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ color: '#9aa3bc', display: 'block', marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Email Address</label>
                <input
                  value={form.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  className="field"
                  style={{ width: '100%', padding: 12, borderRadius: 10, border: errors.email ? '1px solid #e05252' : '1px solid rgba(201,168,76,.18)', background: 'rgba(255,255,255,.04)', color: '#f5f0e8' }}
                  placeholder="you@example.com"
                />
                {errors.email && <div style={{ color: '#e05252', fontSize: 12, marginTop: 6 }}>⚠ {errors.email}</div>}
              </div>
              <div>
                <label style={{ color: '#9aa3bc', display: 'block', marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Password</label>
                <input
                  value={form.password}
                  type={showPassword ? 'text' : 'password'}
                  onChange={(event) => handleChange('password', event.target.value)}
                  className="field"
                  style={{ width: '100%', padding: 12, borderRadius: 10, border: errors.password ? '1px solid #e05252' : '1px solid rgba(201,168,76,.18)', background: 'rgba(255,255,255,.04)', color: '#f5f0e8' }}
                  placeholder="••••••••"
                />
                {errors.password && <div style={{ color: '#e05252', fontSize: 12, marginTop: 6 }}>⚠ {errors.password}</div>}
              </div>
              <button
                onClick={handleLogin}
                disabled={loading}
                style={{ width: '100%', padding: 14, borderRadius: 12, border: 'none', background: '#c9a84c', color: '#081117', fontWeight: 700, cursor: 'pointer' }}
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
              <div style={{ color: '#9aa3bc', fontSize: 12, textAlign: 'center', marginTop: 10 }}>
                New here?{' '}
                <button type="button" onClick={() => setMode('register')} style={{ fontWeight: 700, color: '#c9a84c', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                  Register
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {step === 0 && (
                <>
                  <div>
                    <label style={{ color: '#9aa3bc', display: 'block', marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Full Name</label>
                    <input
                      value={form.name}
                      onChange={(event) => handleChange('name', event.target.value)}
                      placeholder="Rahul Kumar"
                      style={{ width: '100%', padding: 12, borderRadius: 10, border: errors.name ? '1px solid #e05252' : '1px solid rgba(201,168,76,.18)', background: 'rgba(255,255,255,.04)', color: '#f5f0e8' }}
                    />
                    {errors.name && <div style={{ color: '#e05252', fontSize: 12, marginTop: 6 }}>⚠ {errors.name}</div>}
                  </div>
                  <div>
                    <label style={{ color: '#9aa3bc', display: 'block', marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Email Address</label>
                    <input
                      value={form.email}
                      onChange={(event) => handleChange('email', event.target.value)}
                      placeholder="you@example.com"
                      style={{ width: '100%', padding: 12, borderRadius: 10, border: errors.email ? '1px solid #e05252' : '1px solid rgba(201,168,76,.18)', background: 'rgba(255,255,255,.04)', color: '#f5f0e8' }}
                    />
                    {errors.email && <div style={{ color: '#e05252', fontSize: 12, marginTop: 6 }}>⚠ {errors.email}</div>}
                  </div>
                  <div>
                    <label style={{ color: '#9aa3bc', display: 'block', marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Mobile Number</label>
                    <input
                      value={form.phone}
                      onChange={(event) => handleChange('phone', event.target.value.replace(/\D/g, ''))}
                      placeholder="9876543210"
                      maxLength={10}
                      style={{ width: '100%', padding: 12, borderRadius: 10, border: errors.phone ? '1px solid #e05252' : '1px solid rgba(201,168,76,.18)', background: 'rgba(255,255,255,.04)', color: '#f5f0e8' }}
                    />
                    {errors.phone && <div style={{ color: '#e05252', fontSize: 12, marginTop: 6 }}>⚠ {errors.phone}</div>}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div>
                    <label style={{ color: '#9aa3bc', display: 'block', marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Password</label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={(event) => handleChange('password', event.target.value)}
                      placeholder="Min 8 chars, uppercase + number"
                      style={{ width: '100%', padding: 12, borderRadius: 10, border: errors.password ? '1px solid #e05252' : '1px solid rgba(201,168,76,.18)', background: 'rgba(255,255,255,.04)', color: '#f5f0e8' }}
                    />
                    <button type="button" onClick={() => setShowPassword((show) => !show)} style={{ border: 'none', background: 'transparent', color: '#9aa3bc', cursor: 'pointer', marginTop: 8 }}>
                      {showPassword ? 'Hide password' : 'Show password'}
                    </button>
                    <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                      {[1, 2, 3, 4].map((index) => (
                        <div key={index} style={{ flex: 1, height: 4, borderRadius: 4, background: passwordStrength >= index ? strengthColors[passwordStrength] : 'rgba(255,255,255,.08)' }} />
                      ))}
                    </div>
                    <div style={{ color: strengthColors[passwordStrength], fontSize: 12, marginTop: 6 }}>{strengthText[passwordStrength]}</div>
                    {errors.password && <div style={{ color: '#e05252', fontSize: 12, marginTop: 6 }}>⚠ {errors.password}</div>}
                  </div>
                  <div>
                    <label style={{ color: '#9aa3bc', display: 'block', marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Confirm Password</label>
                    <input
                      type="password"
                      value={form.confirm}
                      onChange={(event) => handleChange('confirm', event.target.value)}
                      placeholder="Re-enter password"
                      style={{ width: '100%', padding: 12, borderRadius: 10, border: errors.confirm ? '1px solid #e05252' : '1px solid rgba(201,168,76,.18)', background: 'rgba(255,255,255,.04)', color: '#f5f0e8' }}
                    />
                    {errors.confirm && <div style={{ color: '#e05252', fontSize: 12, marginTop: 6 }}>⚠ {errors.confirm}</div>}
                  </div>
                </>
              )}

              {step === 2 && (
                <div style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(201,168,76,.18)', borderRadius: 14, padding: 18 }}>
                  <h3 style={{ color: '#f5f0e8', marginBottom: 12 }}>Confirm Your Details</h3>
                  {[['Full Name', form.name], ['Email', form.email], ['Phone', form.phone]].map(([label, value]) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(201,168,76,.12)', color: '#d8d1c8' }}>
                      <span>{label}</span>
                      <span style={{ fontWeight: 700 }}>{value}</span>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" onClick={() => setStep((prev) => Math.max(0, prev - 1))} style={{ flex: 1, borderRadius: 12, border: '1px solid rgba(201,168,76,.18)', background: 'transparent', color: '#c9a84c', cursor: 'pointer', padding: 12 }}>
                  ← Back
                </button>
                <button type="button" onClick={handleRegister} disabled={loading} style={{ flex: 2, borderRadius: 12, border: 'none', background: '#c9a84c', color: '#081117', cursor: 'pointer', padding: 12, fontWeight: 700 }}>
                  {loading ? 'Processing…' : step < 2 ? 'Continue →' : 'Create Account'}
                </button>
              </div>
            </div>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <button type="button" onClick={onBack} style={{ border: 'none', background: 'transparent', color: '#9aa3bc', cursor: 'pointer', fontSize: 13 }}>
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
