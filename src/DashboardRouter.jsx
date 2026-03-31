// src/DashboardRouter.jsx
// Reads `profile.role` and renders the correct role-specific dashboard.
// Roles: 'student' | 'advisor' | 'admin' | 'hof'

import React from "react";
import StudentDashboard  from "./dashboards/StudentDashboard";
import AdvisorDashboard  from "./dashboards/AdvisorDashboard";
import AdminDashboard    from "./dashboards/AdminDashboard";
import HOFDashboard      from "./dashboards/HOFDashboard";
import { C, FONT } from "./theme";

export default function DashboardRouter({ profile, onLogout }) {
  if (!profile) return null;

  switch (profile.role) {
    case "student":  return <StudentDashboard profile={profile} onLogout={onLogout} />;
    case "academic_advisor":  return <AdvisorDashboard profile={profile} onLogout={onLogout} />;
    case "admin":    return <AdminDashboard   profile={profile} onLogout={onLogout} />;
    case "head_of_offshore":      return <HOFDashboard     profile={profile} onLogout={onLogout} />;
    default:
      return (
        <div style={{
          minHeight: "100vh", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          fontFamily: FONT, background: C.bg, color: C.navy, gap: 12,
        }}>
          <div style={{ fontSize: 32 }}>🚫</div>
          <p style={{ fontSize: 15, fontWeight: 600 }}>Unknown role: <code>{profile.role}</code></p>
          <p style={{ fontSize: 13, color: C.muted }}>Contact your administrator.</p>
          <button
            onClick={onLogout}
            style={{
              marginTop: 8, padding: "8px 20px", borderRadius: 8,
              background: C.redBg, border: `1px solid ${C.red}30`,
              color: C.red, fontFamily: FONT, fontSize: 13, fontWeight: 600, cursor: "pointer",
            }}
          >Sign out</button>
        </div>
      );
  }
}