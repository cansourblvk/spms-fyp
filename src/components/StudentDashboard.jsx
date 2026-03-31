/**
 * SPMS — Student Dashboard  (White Theme)
 * Save as: src/component/StudentDashboard.jsx
 */

import React, { useState } from "react";

const FONT = "'DM Sans', sans-serif";
const FONT_DISPLAY = "'Playfair Display', serif";

const C = {
  bg:        "#f5f6fa",
  bgDeep:    "#eef0f7",
  white:     "#ffffff",
  navy:      "#1a2e4a",
  navy2:     "#2b4570",
  navyLight: "#3d5a8a",
  gold:      "#b8862e",
  gold2:     "#d4a84b",
  goldLight: "#fdf3e1",
  muted:     "#7a8fa6",
  mutedDark: "#4f6070",
  sidebar:   "#ffffff",
  border:    "#e2e8f0",
  borderDark:"#c8d3de",
  green:     "#1b9e6a",
  greenBg:   "#e8f8f2",
  red:       "#d94040",
  redBg:     "#fdeaea",
  orange:    "#d97706",
  orangeBg:  "#fff4e0",
  cardBg:    "#ffffff",
  shadow:    "rgba(26,46,74,.07)",
  shadowMd:  "rgba(26,46,74,.12)",
};

const NAV = {
  student: [
    { icon: "⊞", label: "Dashboard",     id: "dashboard" },
    { icon: "📄", label: "Documents",     id: "documents" },
    { icon: "📚", label: "Study Plan",    id: "studyplan" },
    { icon: "🔔", label: "Notifications", id: "notifications" },
    { icon: "👤", label: "My Profile",    id: "profile" },
  ],
  academic_advisor: [
    { icon: "⊞", label: "Dashboard",     id: "dashboard" },
    { icon: "✅", label: "Verify Results",id: "verify" },
    { icon: "📋", label: "Study Plans",   id: "studyplans" },
    { icon: "👥", label: "Students",      id: "students" },
    { icon: "🔔", label: "Notifications", id: "notifications" },
  ],
  admin: [
    { icon: "⊞", label: "Dashboard",     id: "dashboard" },
    { icon: "📬", label: "Doc Requests",  id: "requests" },
    { icon: "👤", label: "Manage Users",  id: "users" },
    { icon: "📊", label: "Reports",       id: "reports" },
    { icon: "📡", label: "Visa Reminders",id: "reminders" },
  ],
  head_of_offshore: [
    { icon: "⊞", label: "Dashboard",     id: "dashboard" },
    { icon: "📋", label: "Study Plans",   id: "studyplans" },
    { icon: "🌐", label: "EMGS Status",   id: "emgs" },
    { icon: "📁", label: "Reports",       id: "reports" },
  ],
};

function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function visaColor(days) {
  if (days < 0)  return C.red;
  if (days < 30) return C.red;
  if (days < 90) return C.orange;
  return C.green;
}

function visaBg(days) {
  if (days < 0)  return C.redBg;
  if (days < 30) return C.redBg;
  if (days < 90) return C.orangeBg;
  return C.greenBg;
}

function StatusPill({ label, color, bg }) {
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
      color: color,
    }}>{label}</span>
  );
}

function ActionBtn({ label, icon, variant = "primary", onClick }) {
  const [hov, setHov] = useState(false);
  const base = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    width: "100%",
    border: "none",
    borderRadius: 10,
    padding: "12px 20px",
    fontFamily: FONT,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all .2s",
    letterSpacing: ".01em",
  };
  const styles = {
    primary: {
      background: hov
        ? `linear-gradient(135deg, ${C.navy2}, ${C.navy})`
        : `linear-gradient(135deg, ${C.navy}, ${C.navy2})`,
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

function StatCard({ title, children, accent }) {
  return (
    <div style={{
      background: C.cardBg,
      border: `1px solid ${C.border}`,
      borderRadius: 14,
      padding: "22px 24px",
      flex: 1,
      minWidth: 0,
      position: "relative",
      overflow: "hidden",
      boxShadow: `0 2px 12px ${C.shadow}`,
    }}>
      {accent && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0,
          height: 3,
          background: `linear-gradient(90deg, ${accent}, ${accent}44)`,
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

function StudentDashboard({ profile }) {
  const visaExpiry = "2026-03-12";
  const days = daysUntil(visaExpiry);
  const vColor = visaColor(days);
  const vBg    = visaBg(days);
  const gpa = 1.85;
  const isProbation = gpa < 2.0;

  const recentDocs = [
    { type: "Attendance Letter", status: "Approved",  date: "Jan 15, 2026", color: C.green, bg: C.greenBg },
    { type: "Supporting Letter", status: "Pending",   date: "Feb 02, 2026", color: C.orange, bg: C.orangeBg },
    { type: "Semester Results",  status: "Verified",  date: "Jan 10, 2026", color: C.green, bg: C.greenBg },
  ];

  return (
    <div>
      {/* Welcome banner */}
      <div style={{
        background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navy2} 100%)`,
        borderRadius: 16,
        padding: "26px 30px",
        marginBottom: 24,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 16,
        boxShadow: `0 4px 20px ${C.shadowMd}`,
      }}>
        <div>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: "#fff", fontWeight: 700, marginBottom: 5 }}>
            Good morning, <span style={{ color: C.gold2 }}>{profile?.full_name?.split(" ")[0] || "Student"}</span> 👋
          </h2>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,.55)" }}>
            Student ID: <strong style={{ color: "rgba(255,255,255,.85)" }}>{profile?.student_id || "—"}</strong>
            &nbsp;·&nbsp; Academic Session 2025/2026
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <StatusPill label={isProbation ? "On Probation" : "Active"}
            color={isProbation ? "#ff8080" : "#5de8b0"} bg={isProbation ? "rgba(224,82,82,.25)" : "rgba(61,191,127,.25)"} />
          <StatusPill label="Visa Active" color="#5de8b0" bg="rgba(61,191,127,.25)" />
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: "flex", gap: 18, marginBottom: 24, flexWrap: "wrap" }}>
        <StatCard title="Visa Status" accent={vColor}>
          <div style={{ fontSize: 26, fontWeight: 700, color: vColor, fontFamily: FONT_DISPLAY, marginBottom: 4 }}>
            {days > 0 ? `${days} days` : "Expired"}
          </div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 14 }}>
            Expires {new Date(visaExpiry).toLocaleDateString("en-MY", { day: "2-digit", month: "short", year: "numeric" })}
          </div>
          <div style={{ height: 6, borderRadius: 99, background: C.bgDeep, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${Math.min(100, Math.max(0, (days / 365) * 100))}%`,
              background: `linear-gradient(90deg, ${vColor}, ${vColor}88)`,
              borderRadius: 99,
              transition: "width .6s ease",
            }}/>
          </div>
        </StatCard>

        <StatCard title="Academic Status" accent={isProbation ? C.red : C.green}>
          <div style={{ fontSize: 26, fontWeight: 700, color: isProbation ? C.red : C.green, fontFamily: FONT_DISPLAY, marginBottom: 4 }}>
            {gpa.toFixed(2)} GPA
          </div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 12 }}>Current Cumulative GPA</div>
          <StatusPill label={isProbation ? "Probation — Max 12 Credits" : "Good Standing"}
            color={isProbation ? C.red : C.green} bg={isProbation ? C.redBg : C.greenBg} />
        </StatCard>

        <StatCard title="Current Semester" accent={C.gold}>
          <div style={{ fontSize: 26, fontWeight: 700, color: C.gold, fontFamily: FONT_DISPLAY, marginBottom: 4 }}>Sem 2</div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>2025 / 2026</div>
          <div style={{ fontSize: 12, color: C.muted }}>📅 &nbsp;Exam period: Apr 2026</div>
        </StatCard>
      </div>

      {/* Quick Actions */}
      <div style={{
        background: C.cardBg,
        border: `1px solid ${C.border}`,
        borderRadius: 14,
        padding: "22px 24px",
        marginBottom: 24,
        boxShadow: `0 2px 12px ${C.shadow}`,
      }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.muted, marginBottom: 16 }}>
          Quick Actions
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 12 }}>
          <ActionBtn icon="📄" label="Request Attendance Letter" variant="primary" />
          <ActionBtn icon="📋" label="Request Supporting Letter" variant="secondary" />
          <ActionBtn icon="📤" label="Upload Semester Result"    variant="secondary" />
          {isProbation && <ActionBtn icon="📚" label="Generate Study Plan" variant="danger" />}
        </div>
      </div>

      {/* Recent Documents */}
      <div style={{
        background: C.cardBg,
        border: `1px solid ${C.border}`,
        borderRadius: 14,
        padding: "22px 24px",
        boxShadow: `0 2px 12px ${C.shadow}`,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.muted }}>
            Recent Documents
          </div>
          <button style={{ background: "none", border: "none", color: C.navy2, fontSize: 12, cursor: "pointer", fontFamily: FONT, fontWeight: 600 }}>
            View all →
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {recentDocs.map((doc, i) => (
            <div key={i} style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: C.bg,
              border: `1px solid ${C.border}`,
              borderRadius: 10,
              padding: "12px 16px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36,
                  borderRadius: 8,
                  background: doc.bg,
                  border: `1px solid ${doc.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16,
                }}>📄</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>{doc.type}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{doc.date}</div>
                </div>
              </div>
              <StatusPill label={doc.status} color={doc.color} bg={doc.bg} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({ profile }) {
  const stats = [
    { label: "Pending Requests", value: 12, color: C.orange, bg: C.orangeBg, icon: "📬" },
    { label: "Approved Today",   value: 5,  color: C.green,  bg: C.greenBg,  icon: "✅" },
    { label: "Expiring Visas",   value: 8,  color: C.red,    bg: C.redBg,    icon: "⚠️" },
    { label: "Total Students",   value: 142,color: C.navy,   bg: C.bgDeep,   icon: "👥" },
  ];
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: C.navy, marginBottom: 6 }}>Admin Overview</h2>
        <p style={{ fontSize: 13, color: C.muted }}>Welcome back, {profile?.full_name?.split(" ")[0]}. Here's today's summary.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            background: C.cardBg, border: `1px solid ${C.border}`,
            borderRadius: 14, padding: "20px 22px",
            borderTop: `3px solid ${s.color}`,
            boxShadow: `0 2px 12px ${C.shadow}`,
          }}>
            <div style={{ fontSize: 22, marginBottom: 10, background: s.bg, display: "inline-flex", padding: "8px", borderRadius: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color, fontFamily: FONT_DISPLAY }}>{s.value}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: C.cardBg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px", boxShadow: `0 2px 12px ${C.shadow}` }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.muted, marginBottom: 16 }}>Quick Actions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <ActionBtn icon="📬" label="Review Pending Requests" variant="primary" />
            <ActionBtn icon="📡" label="Send Visa Reminders" variant="secondary" />
            <ActionBtn icon="📊" label="Generate Report" variant="secondary" />
          </div>
        </div>
        <div style={{ background: C.cardBg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px", boxShadow: `0 2px 12px ${C.shadow}` }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.muted, marginBottom: 16 }}>Expiring Visas Soon</div>
          {["Raj Kumar — 12 days", "Liu Wei — 18 days", "Fatima Al-Sayed — 25 days"].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, padding: "9px 12px", background: C.redBg, borderRadius: 8 }}>
              <span style={{ fontSize: 16 }}>⚠️</span>
              <span style={{ fontSize: 13, color: C.red, fontWeight: 500 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdvisorDashboard({ profile }) {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: C.navy, marginBottom: 6 }}>Academic Advisor Dashboard</h2>
        <p style={{ fontSize: 13, color: C.muted }}>Hello, Dr. {profile?.full_name?.split(" ").pop()}. You have pending tasks.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Results Pending", value: 6,  color: C.orange, bg: C.orangeBg, icon: "📤" },
          { label: "Study Plans",     value: 3,  color: C.red,    bg: C.redBg,    icon: "📚" },
          { label: "Students",        value: 38, color: C.navy,   bg: C.bgDeep,   icon: "👥" },
        ].map((s, i) => (
          <div key={i} style={{ background: C.cardBg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "20px 22px", borderTop: `3px solid ${s.color}`, boxShadow: `0 2px 12px ${C.shadow}` }}>
            <div style={{ fontSize: 22, marginBottom: 10, background: s.bg, display: "inline-flex", padding: "8px", borderRadius: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color, fontFamily: FONT_DISPLAY }}>{s.value}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: C.cardBg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px", boxShadow: `0 2px 12px ${C.shadow}` }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.muted, marginBottom: 16 }}>Quick Actions</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <ActionBtn icon="✅" label="Verify Student Results" variant="primary" />
          <ActionBtn icon="📋" label="Review Study Plans" variant="secondary" />
        </div>
      </div>
    </div>
  );
}

function HODDashboard({ profile }) {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: C.navy, marginBottom: 6 }}>Head of Offshore Dashboard</h2>
        <p style={{ fontSize: 13, color: C.muted }}>Overview of international student compliance status.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Plans to Approve", value: 4,   color: C.orange, bg: C.orangeBg, icon: "📋" },
          { label: "EMGS Compliant",   value: 138, color: C.green,  bg: C.greenBg,  icon: "🌐" },
          { label: "Non-Compliant",    value: 4,   color: C.red,    bg: C.redBg,    icon: "⚠️" },
        ].map((s, i) => (
          <div key={i} style={{ background: C.cardBg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "20px 22px", borderTop: `3px solid ${s.color}`, boxShadow: `0 2px 12px ${C.shadow}` }}>
            <div style={{ fontSize: 22, marginBottom: 10, background: s.bg, display: "inline-flex", padding: "8px", borderRadius: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color, fontFamily: FONT_DISPLAY }}>{s.value}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: C.cardBg, border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px", boxShadow: `0 2px 12px ${C.shadow}` }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.muted, marginBottom: 16 }}>Quick Actions</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <ActionBtn icon="📋" label="Approve Study Plans" variant="primary" />
          <ActionBtn icon="📁" label="Download Reports" variant="secondary" />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard({ profile, onLogout }) {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const role = profile?.role || "student";
  const nav  = NAV[role] || NAV.student;

  const roleLabel = {
    student:          "Student",
    academic_advisor: "Academic Advisor",
    admin:            "Administrator",
    head_of_offshore: "Head of Offshore",
  }[role] || "User";

  const initials = profile?.full_name
    ? profile.full_name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
    : "U";

  const pageTitle = nav.find(n => n.id === activeNav)?.label || "Dashboard";

  const renderContent = () => {
    if (role === "admin")            return <AdminDashboard   profile={profile} />;
    if (role === "academic_advisor") return <AdvisorDashboard profile={profile} />;
    if (role === "head_of_offshore") return <HODDashboard     profile={profile} />;
    return <StudentDashboard profile={profile} />;
  };

  return (
    <div style={{ fontFamily: FONT, background: C.bg, minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* Top Header */}
      <header style={{
        height: 62,
        background: C.white,
        borderBottom: `1px solid ${C.border}`,
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: 16,
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: `0 1px 12px ${C.shadow}`,
      }}>
        <button
          onClick={() => setSidebarOpen(o => !o)}
          style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, fontSize: 20, padding: 4, lineHeight: 1 }}
        >☰</button>

        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 700, color: C.navy, letterSpacing: "-.2px", marginRight: "auto" }}>
          <span style={{ color: C.gold }}>SP</span>MS
          <span style={{ fontSize: 11, color: C.muted, marginLeft: 10, fontFamily: FONT, fontWeight: 400, letterSpacing: ".06em" }}>
            Smart Passport Management
          </span>
        </div>

        <div style={{ position: "relative", cursor: "pointer" }}>
          <span style={{ fontSize: 18 }}>🔔</span>
          <span style={{
            position: "absolute", top: -3, right: -3,
            width: 14, height: 14,
            background: C.red,
            borderRadius: "50%",
            fontSize: 8, fontWeight: 700,
            color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: `2px solid ${C.white}`,
          }}>2</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 16, borderLeft: `1px solid ${C.border}` }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.navy, lineHeight: 1.2 }}>{profile?.full_name || "User"}</div>
            <div style={{ fontSize: 10, color: C.gold, letterSpacing: ".07em", textTransform: "uppercase", fontWeight: 700 }}>{roleLabel}</div>
          </div>
          <div style={{
            width: 34, height: 34,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${C.navy}, ${C.navy2})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, color: "#fff", fontSize: 13,
          }}>{initials}</div>
          <button
            onClick={onLogout}
            style={{
              background: C.redBg,
              border: `1px solid ${C.red}30`,
              borderRadius: 8,
              padding: "6px 14px",
              fontFamily: FONT,
              fontSize: 12,
              fontWeight: 600,
              color: C.red,
              cursor: "pointer",
            }}
          >Sign out</button>
        </div>
      </header>

      {/* Body */}
      <div style={{ display: "flex", flex: 1 }}>

        {/* Sidebar */}
        <aside style={{
          width: sidebarOpen ? 224 : 0,
          minWidth: sidebarOpen ? 224 : 0,
          background: C.white,
          borderRight: `1px solid ${C.border}`,
          transition: "width .25s ease, min-width .25s ease",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: sidebarOpen ? `2px 0 12px ${C.shadow}` : "none",
        }}>
          <div style={{ padding: "20px 0", flex: 1 }}>
            {/* role badge */}
            <div style={{ padding: "0 16px 18px", borderBottom: `1px solid ${C.border}`, marginBottom: 8 }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: C.goldLight,
                border: `1px solid ${C.gold}30`,
                borderRadius: 6,
                padding: "5px 10px",
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.gold, display: "inline-block" }}/>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.gold, letterSpacing: ".08em", textTransform: "uppercase" }}>
                  {roleLabel}
                </span>
              </div>
            </div>

            {nav.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  width: "100%",
                  background: activeNav === item.id ? C.bgDeep : "transparent",
                  border: "none",
                  borderLeft: activeNav === item.id ? `3px solid ${C.navy}` : "3px solid transparent",
                  padding: "11px 16px",
                  cursor: "pointer",
                  fontFamily: FONT,
                  fontSize: 13,
                  fontWeight: activeNav === item.id ? 600 : 400,
                  color: activeNav === item.id ? C.navy : C.mutedDark,
                  textAlign: "left",
                  transition: "all .18s",
                  whiteSpace: "nowrap",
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

        {/* Main Content */}
        <main style={{
          flex: 1,
          padding: "28px 32px",
          overflowY: "auto",
          minWidth: 0,
        }}>
          <div style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 4, height: 22, background: `linear-gradient(180deg, ${C.navy}, ${C.navy2})`, borderRadius: 99 }}/>
            <h1 style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 700, color: C.navy }}>
              {pageTitle}
            </h1>
          </div>
          {renderContent()}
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