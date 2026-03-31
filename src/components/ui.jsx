// src/components/ui.jsx — Shared UI primitives for SPMS

import React, { useState } from "react";
import { C, FONT, FONT_DISPLAY } from "../theme";

// ── Status Pill ────────────────────────────────────────────────
export function StatusPill({ label, color, bg }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "4px 11px",
      borderRadius: 50,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: ".06em",
      textTransform: "uppercase",
      background: bg || color + "15",
      border: `1px solid ${color}40`,
      color,
    }}>{label}</span>
  );
}

// ── Action Button ──────────────────────────────────────────────
export function ActionBtn({ label, icon, variant = "primary", onClick }) {
  const [hov, setHov] = useState(false);
  const base = {
    display: "flex", alignItems: "center", justifyContent: "center",
    gap: 10, width: "100%", border: "none", borderRadius: 10,
    padding: "12px 20px", fontFamily: FONT, fontSize: 13, fontWeight: 600,
    cursor: "pointer", transition: "all .2s", letterSpacing: ".01em",
  };
  const styles = {
    primary: {
      background: hov ? `linear-gradient(135deg,${C.navy2},${C.navy})` : `linear-gradient(135deg,${C.navy},${C.navy2})`,
      color: "#fff",
      boxShadow: hov ? `0 6px 18px ${C.shadowMd}` : `0 2px 8px ${C.shadow}`,
      transform: hov ? "translateY(-1px)" : "none",
    },
    secondary: {
      background: hov ? C.bgDeep : C.bg,
      color: C.navy,
      border: `1px solid ${C.border}`,
      boxShadow: hov ? `0 4px 12px ${C.shadow}` : "none",
    },
    danger: {
      background: hov ? C.redBg : "#fff5f5",
      color: C.red,
      border: `1px solid ${C.red}30`,
    },
    gold: {
      background: hov ? `linear-gradient(135deg,${C.gold2},${C.gold})` : `linear-gradient(135deg,${C.gold},${C.gold2})`,
      color: C.navy,
      boxShadow: hov ? `0 6px 18px rgba(184,134,46,.35)` : `0 2px 8px ${C.shadow}`,
      transform: hov ? "translateY(-1px)" : "none",
    },
  };
  return (
    <button
      style={{ ...base, ...styles[variant] }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
    >
      {icon && <span style={{ fontSize: 15 }}>{icon}</span>}
      {label}
    </button>
  );
}

// ── Stat Card ──────────────────────────────────────────────────
export function StatCard({ title, children, accent }) {
  return (
    <div style={{
      background: C.cardBg,
      border: `1px solid ${C.border}`,
      borderRadius: 14,
      padding: "22px 24px",
      flex: 1, minWidth: 0,
      position: "relative", overflow: "hidden",
      boxShadow: `0 2px 12px ${C.shadow}`,
    }}>
      {accent && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 3,
          background: `linear-gradient(90deg,${accent},${accent}44)`,
          borderRadius: "14px 14px 0 0",
        }}/>
      )}
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.muted, marginBottom: 14 }}>
        {title}
      </div>
      {children}
    </div>
  );
}

// ── Metric Tile (icon + number + label) ───────────────────────
export function MetricTile({ icon, value, label, color, bg }) {
  return (
    <div style={{
      background: C.cardBg, border: `1px solid ${C.border}`,
      borderRadius: 14, padding: "20px 22px",
      borderTop: `3px solid ${color}`,
      boxShadow: `0 2px 12px ${C.shadow}`,
    }}>
      <div style={{
        fontSize: 20, marginBottom: 12,
        background: bg, display: "inline-flex",
        padding: "8px", borderRadius: 8,
      }}>{icon}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color, fontFamily: FONT_DISPLAY }}>{value}</div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{label}</div>
    </div>
  );
}

// ── Section Panel ──────────────────────────────────────────────
export function Panel({ title, children, action }) {
  return (
    <div style={{
      background: C.cardBg, border: `1px solid ${C.border}`,
      borderRadius: 14, padding: "22px 24px",
      boxShadow: `0 2px 12px ${C.shadow}`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.muted }}>
          {title}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

// ── Dashboard Shell (sidebar + topbar + main) ─────────────────
export function DashboardShell({ profile, roleLabel, navItems, onLogout, activeNav, setActiveNav, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const initials = profile?.full_name
    ? profile.full_name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
    : "U";

  const pageTitle = navItems.find(n => n.id === activeNav)?.label || "Dashboard";

  return (
    <div style={{ fontFamily: FONT, background: C.bg, minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* ── Top Header ── */}
      <header style={{
        height: 62, background: C.white,
        borderBottom: `1px solid ${C.border}`,
        display: "flex", alignItems: "center",
        padding: "0 24px", gap: 16,
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: `0 1px 12px ${C.shadow}`,
      }}>
        <button
          onClick={() => setSidebarOpen(o => !o)}
          style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, fontSize: 20, padding: 4 }}
        >☰</button>

        {/* Logo */}
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 700, color: C.navy, letterSpacing: "-.2px", marginRight: "auto" }}>
          <span style={{ color: C.gold }}>SP</span>MS
          <span style={{ fontSize: 16, color: C.muted, marginLeft: 10, fontFamily: FONT, fontWeight: 400, letterSpacing: ".03em" }}>
            Smart Passport Management System
          </span>
        </div>

        {/* Bell */}
        <div style={{ position: "relative", cursor: "pointer" }}>
          <span style={{ fontSize: 18 }}>🔔</span>
          <span style={{
            position: "absolute", top: -3, right: -3, width: 14, height: 14,
            background: C.red, borderRadius: "50%", fontSize: 8, fontWeight: 700,
            color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            border: `2px solid ${C.white}`,
          }}>2</span>
        </div>

        {/* User */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 16, borderLeft: `1px solid ${C.border}` }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.navy, lineHeight: 1.2 }}>{profile?.full_name || "User"}</div>
            <div style={{ fontSize: 10, color: C.gold, letterSpacing: ".07em", textTransform: "uppercase", fontWeight: 700 }}>{roleLabel}</div>
          </div>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: `linear-gradient(135deg,${C.navy},${C.navy2})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, color: "#fff", fontSize: 13,
          }}>{initials}</div>
          <button onClick={onLogout} style={{
            background: C.redBg, border: `1px solid ${C.red}30`,
            borderRadius: 8, padding: "6px 14px",
            fontFamily: FONT, fontSize: 12, fontWeight: 600, color: C.red, cursor: "pointer",
          }}>Sign out</button>
        </div>
      </header>

      {/* ── Body ── */}
      <div style={{ display: "flex", flex: 1 }}>

        {/* Sidebar */}
        <aside style={{
          width: sidebarOpen ? 224 : 0, minWidth: sidebarOpen ? 224 : 0,
          background: C.white, borderRight: `1px solid ${C.border}`,
          transition: "width .25s ease, min-width .25s ease",
          overflow: "hidden", display: "flex", flexDirection: "column",
          boxShadow: sidebarOpen ? `2px 0 12px ${C.shadow}` : "none",
        }}>
          <div style={{ padding: "20px 0", flex: 1 }}>
            {/* Role badge */}
            <div style={{ padding: "0 16px 18px", borderBottom: `1px solid ${C.border}`, marginBottom: 8 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                background: C.goldLight, border: `1px solid ${C.gold}30`,
                borderRadius: 6, padding: "5px 10px",
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.gold, display: "inline-block" }}/>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.gold, letterSpacing: ".08em", textTransform: "uppercase" }}>
                  {roleLabel}
                </span>
              </div>
            </div>

            {navItems.map(item => (
              <button key={item.id} onClick={() => setActiveNav(item.id)} style={{
                display: "flex", alignItems: "center", gap: 12, width: "100%",
                background: activeNav === item.id ? C.bgDeep : "transparent",
                border: "none",
                borderLeft: activeNav === item.id ? `3px solid ${C.navy}` : "3px solid transparent",
                padding: "11px 16px", cursor: "pointer", fontFamily: FONT,
                fontSize: 13, fontWeight: activeNav === item.id ? 600 : 400,
                color: activeNav === item.id ? C.navy : C.mutedDark,
                textAlign: "left", transition: "all .18s", whiteSpace: "nowrap",
              }}
                onMouseEnter={e => { if (activeNav !== item.id) e.currentTarget.style.background = C.bg; }}
                onMouseLeave={e => { if (activeNav !== item.id) e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ fontSize: 16, width: 20, textAlign: "center" }}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          <div style={{ padding: "16px", borderTop: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 10, color: C.muted, textAlign: "center", lineHeight: 1.6 }}>
              SPMS v1.0 &nbsp;·&nbsp; USM 2025/2026
            </div>
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, padding: "28px 32px", overflowY: "auto", minWidth: 0 }}>
          <div style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 4, height: 22, background: `linear-gradient(180deg,${C.navy},${C.navy2})`, borderRadius: 99 }}/>
            <h1 style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 700, color: C.navy }}>{pageTitle}</h1>
          </div>
          {children}
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #c8d3de; border-radius: 99px; }
      `}</style>
    </div>
  );
}