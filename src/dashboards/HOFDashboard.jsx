// src/dashboards/HOFDashboard.jsx
import React, { useState } from "react";
import { C, FONT_DISPLAY, NAV_ITEMS, ROLE_LABELS } from "../theme";
import { DashboardShell, MetricTile, ActionBtn, Panel, StatusPill } from "../components/ui";

export default function HOFDashboard({ profile, onLogout }) {
  const [activeNav, setActiveNav] = useState("dashboard");

  // ── Demo data (replace with real Supabase queries) ──────────
  const metrics = [
    { label: "Study Plans to Approve", value: 4,   color: C.orange, bg: C.orangeBg, icon: "📋" },
    { label: "EMGS Compliant",         value: 138, color: C.green,  bg: C.greenBg,  icon: "🌐" },
    { label: "Non-Compliant",          value: 4,   color: C.red,    bg: C.redBg,    icon: "⚠️" },
    { label: "Total Offshore Students",value: 142, color: C.navy,   bg: C.bgDeep,   icon: "🎓" },
  ];

  const studyPlansQueue = [
    { student: "Ahmad Zulkifli",  advisor: "Dr. Siti Aminah",  credits: 12, submitted: "Mar 20, 2026" },
    { student: "Sara Mohd Amin",  advisor: "Dr. James Lim",    credits: 9,  submitted: "Mar 19, 2026" },
    { student: "Ramesh Kumar",    advisor: "Dr. Siti Aminah",  credits: 12, submitted: "Mar 18, 2026" },
    { student: "Nadia Ibrahim",   advisor: "Dr. James Lim",    credits: 12, submitted: "Mar 17, 2026" },
  ];

  const emgsIssues = [
    { student: "Hassan Al-Rashid",  issue: "Missing health cert",  severity: "High",   color: C.red,    bg: C.redBg    },
    { student: "Mei Ling Tan",      issue: "Expired endorsement",  severity: "High",   color: C.red,    bg: C.redBg    },
    { student: "Vijay Nair",        issue: "Pending insurance",    severity: "Medium", color: C.orange, bg: C.orangeBg },
    { student: "Amara Osei",        issue: "Address mismatch",     severity: "Low",    color: C.gold,   bg: C.goldLight},
  ];
  // ────────────────────────────────────────────────────────────

  return (
    <DashboardShell
      profile={profile}
      roleLabel={ROLE_LABELS.hof}
      navItems={NAV_ITEMS.hof}
      onLogout={onLogout}
      activeNav={activeNav}
      setActiveNav={setActiveNav}
    >
      {/* Welcome */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: C.navy, marginBottom: 5 }}>
          Head of Offshore Dashboard
        </h2>
        <p style={{ fontSize: 13, color: C.muted }}>
          Overview of international student compliance and study plan approvals.
        </p>
      </div>

      {/* Metric tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        {metrics.map((m, i) => <MetricTile key={i} {...m} />)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Study Plans approval queue */}
        <Panel
          title="Study Plans Awaiting HOF Approval"
          action={<button style={{ background: "none", border: "none", color: C.navy2, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>View all →</button>}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {studyPlansQueue.map((p, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                background: C.bg, border: `1px solid ${C.border}`,
                borderRadius: 10, padding: "12px 16px",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: 8,
                    background: C.orangeBg, border: `1px solid ${C.orange}30`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
                  }}>📋</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>{p.student}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>
                      {p.credits} credits · Advisor: {p.advisor} · {p.submitted}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{
                    padding: "6px 14px", borderRadius: 7, border: "none",
                    background: C.greenBg, color: C.green, fontSize: 12, fontWeight: 600, cursor: "pointer",
                  }}>Approve</button>
                  <button style={{
                    padding: "6px 14px", borderRadius: 7, border: "none",
                    background: C.redBg, color: C.red, fontSize: 12, fontWeight: 600, cursor: "pointer",
                  }}>Reject</button>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Quick Actions */}
        <Panel title="Quick Actions">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <ActionBtn icon="📋" label="Approve Study Plans"    variant="primary" />
            <ActionBtn icon="🌐" label="View EMGS Status"       variant="secondary" />
            <ActionBtn icon="📁" label="Download Reports"       variant="secondary" />
          </div>
        </Panel>
      </div>

      {/* EMGS Non-Compliance Issues */}
      <Panel title="EMGS Non-Compliance Issues">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {emgsIssues.map((e, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              background: C.bg, border: `1px solid ${C.border}`,
              borderRadius: 10, padding: "12px 16px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: e.bg, border: `1px solid ${e.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
                }}>🌐</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>{e.student}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{e.issue}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <StatusPill label={e.severity} color={e.color} bg={e.bg} />
                <button style={{
                  padding: "6px 14px", borderRadius: 7, border: "none",
                  background: C.navy, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer",
                }}>Resolve</button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </DashboardShell>
  );
}