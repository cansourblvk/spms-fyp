// src/dashboards/AdvisorDashboard.jsx
import React, { useState } from "react";
import { C, FONT_DISPLAY, NAV_ITEMS, ROLE_LABELS } from "../theme";
import { DashboardShell, MetricTile, ActionBtn, Panel, StatusPill } from "../components/ui";

export default function AdvisorDashboard({ profile, onLogout }) {
  const [activeNav, setActiveNav] = useState("dashboard");

  // ── Demo data (replace with real Supabase queries) ──────────
  const metrics = [
    { label: "Results Pending Verification", value: 6,  color: C.orange, bg: C.orangeBg, icon: "📤" },
    { label: "Study Plans to Review",        value: 3,  color: C.red,    bg: C.redBg,    icon: "📚" },
    { label: "Assigned Students",            value: 38, color: C.navy,   bg: C.bgDeep,   icon: "👥" },
    { label: "Verified This Week",           value: 14, color: C.green,  bg: C.greenBg,  icon: "✅" },
  ];

  const pendingResults = [
    { student: "Ahmad Zulkifli",  semester: "Sem 1 2025/26", submitted: "Mar 18, 2026", gpa: "1.72" },
    { student: "Nguyen Thi Lan",  semester: "Sem 1 2025/26", submitted: "Mar 19, 2026", gpa: "3.14" },
    { student: "Kenji Watanabe",  semester: "Sem 1 2025/26", submitted: "Mar 20, 2026", gpa: "2.88" },
  ];

  const studyPlans = [
    { student: "Ahmad Zulkifli",  credits: 12, status: "Pending Review",  color: C.orange, bg: C.orangeBg },
    { student: "Sara Mohd Amin",  credits: 9,  status: "Awaiting HOF",    color: C.navy2,  bg: C.bgDeep   },
    { student: "Ramesh Kumar",    credits: 12, status: "Pending Review",   color: C.orange, bg: C.orangeBg },
  ];
  // ────────────────────────────────────────────────────────────

  return (
    <DashboardShell
      profile={profile}
      roleLabel={ROLE_LABELS.advisor}
      navItems={NAV_ITEMS.advisor}
      onLogout={onLogout}
      activeNav={activeNav}
      setActiveNav={setActiveNav}
    >
      {/* Welcome */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: C.navy, marginBottom: 5 }}>
          Academic Advisor Dashboard
        </h2>
        <p style={{ fontSize: 13, color: C.muted }}>
          Hello, Dr. {profile?.full_name?.split(" ").pop()}. You have pending tasks awaiting your review.
        </p>
      </div>

      {/* Metric tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        {metrics.map((m, i) => <MetricTile key={i} {...m} />)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Pending results */}
        <Panel
          title="Results Pending Verification"
          action={<button style={{ background: "none", border: "none", color: C.navy2, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>View all →</button>}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {pendingResults.map((r, i) => (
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
                  }}>📤</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>{r.student}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>{r.semester} · Submitted {r.submitted}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    fontSize: 13, fontWeight: 700,
                    color: parseFloat(r.gpa) < 2.0 ? C.red : C.green,
                  }}>GPA {r.gpa}</span>
                  <button style={{
                    padding: "6px 14px", borderRadius: 7, border: "none",
                    background: C.navy, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer",
                  }}>Verify</button>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Quick Actions */}
        <Panel title="Quick Actions">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <ActionBtn icon="✅" label="Verify Student Results" variant="primary" />
            <ActionBtn icon="📋" label="Review Study Plans"     variant="secondary" />
            <ActionBtn icon="👥" label="View My Students"       variant="secondary" />
          </div>
        </Panel>
      </div>

      {/* Study Plans */}
      <Panel title="Study Plans Awaiting Review">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {studyPlans.map((p, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              background: C.bg, border: `1px solid ${C.border}`,
              borderRadius: 10, padding: "12px 16px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: p.bg, border: `1px solid ${p.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
                }}>📚</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>{p.student}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>Credit load: {p.credits} credits (probation)</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <StatusPill label={p.status} color={p.color} bg={p.bg} />
                <button style={{
                  padding: "6px 14px", borderRadius: 7, border: "none",
                  background: C.navy, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer",
                }}>Review</button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </DashboardShell>
  );
}