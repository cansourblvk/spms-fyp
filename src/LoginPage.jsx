// src/LoginPage.jsx
import React, { useState } from "react";
import { loginAndFetchProfile } from "./supabaseAuth";
import { C, FONT, FONT_DISPLAY } from "./theme";

export default function LoginPage({ onLogin }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const handleSubmit = async () => {
    if (!email || !password) { setError("Please enter your email and password."); return; }
    setLoading(true);
    setError("");
    const { profile, error: err } = await loginAndFetchProfile(email, password);
    setLoading(false);
    if (err) { setError(err); return; }
    onLogin(profile);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: C.bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: FONT,
      padding: 24,
    }}>
      <div style={{
        width: "100%",
        maxWidth: 420,
        background: C.white,
        borderRadius: 20,
        boxShadow: `0 8px 40px ${C.shadowMd}`,
        overflow: "hidden",
      }}>
        {/* Header band */}
        <div style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navy2} 100%)`,
          padding: "36px 40px 32px",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 700, color: "#fff", marginBottom: 6 }}>
            <span style={{ color: C.gold2 }}>SP</span>MS
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,.5)", letterSpacing: ".1em", textTransform: "uppercase" }}>
            Smart Passport Management System
          </div>
        </div>

        {/* Form */}
        <div style={{ padding: "36px 40px" }}>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 20, color: C.navy, marginBottom: 6 }}>
            Welcome back
          </h2>
          <p style={{ fontSize: 13, color: C.muted, marginBottom: 28 }}>
            Sign in to access your dashboard.
          </p>

          {/* Email */}
          <label style={{ display: "block", marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.mutedDark, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 6 }}>
              Email
            </div>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@university.edu"
              style={{
                width: "100%", padding: "11px 14px",
                border: `1px solid ${C.border}`, borderRadius: 10,
                fontFamily: FONT, fontSize: 14, color: C.navy,
                background: C.bg, outline: "none",
                transition: "border .2s",
              }}
              onFocus={e => e.target.style.borderColor = C.navy}
              onBlur={e  => e.target.style.borderColor = C.border}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
            />
          </label>

          {/* Password */}
          <label style={{ display: "block", marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.mutedDark, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 6 }}>
              Password
            </div>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: "100%", padding: "11px 14px",
                border: `1px solid ${C.border}`, borderRadius: 10,
                fontFamily: FONT, fontSize: 14, color: C.navy,
                background: C.bg, outline: "none",
                transition: "border .2s",
              }}
              onFocus={e => e.target.style.borderColor = C.navy}
              onBlur={e  => e.target.style.borderColor = C.border}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
            />
          </label>

          {/* Error */}
          {error && (
            <div style={{
              background: C.redBg, border: `1px solid ${C.red}30`,
              borderRadius: 8, padding: "10px 14px",
              fontSize: 13, color: C.red, marginBottom: 18,
            }}>⚠️ {error}</div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%", padding: "13px",
              background: loading
                ? C.muted
                : `linear-gradient(135deg, ${C.navy}, ${C.navy2})`,
              border: "none", borderRadius: 10,
              fontFamily: FONT, fontSize: 14, fontWeight: 700,
              color: "#fff", cursor: loading ? "not-allowed" : "pointer",
              boxShadow: `0 4px 16px ${C.shadowMd}`,
              transition: "all .2s",
            }}
          >
            {loading ? "Signing in…" : "Sign In →"}
          </button>

          <p style={{ fontSize: 11, color: C.muted, textAlign: "center", marginTop: 20 }}>
            Universiti Sains Malaysia · 2025/2026
          </p>
        </div>
      </div>
    </div>
  );
}