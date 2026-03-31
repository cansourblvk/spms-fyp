// src/theme.js — Shared design tokens for SPMS dashboards

export const FONT         = "'Yantramanav'";
export const FONT_DISPLAY = "'Yantramanav";

export const C = {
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

export const ROLE_LABELS = {
  student:          "Student",
  academic_advisor:          "Academic Advisor",
  admin:            "Administrator",
  head_of_offshore:              "Head of Offshore",
};

export const NAV_ITEMS = {
  student: [
    { icon: "⊞",  label: "Dashboard",     id: "dashboard" },
    { icon: "📄", label: "Documents",     id: "documents" },
    { icon: "📚", label: "Study Plan",    id: "studyplan" },
    { icon: "🔔", label: "Notifications", id: "notifications" },
    { icon: "👤", label: "My Profile",    id: "profile" },
  ],
  advisor: [
    { icon: "⊞",  label: "Dashboard",     id: "dashboard" },
    { icon: "✅", label: "Verify Results", id: "verify" },
    { icon: "📋", label: "Study Plans",    id: "studyplans" },
    { icon: "👥", label: "Students",       id: "students" },
    { icon: "🔔", label: "Notifications",  id: "notifications" },
  ],
  admin: [
    { icon: "⊞",  label: "Dashboard",      id: "dashboard" },
    { icon: "📬", label: "Doc Requests",   id: "requests" },
    { icon: "👤", label: "Manage Users",   id: "users" },
    { icon: "📊", label: "Reports",        id: "reports" },
    { icon: "📡", label: "Visa Reminders", id: "reminders" },
  ],
  hof: [
    { icon: "⊞",  label: "Dashboard",   id: "dashboard" },
    { icon: "📋", label: "Study Plans", id: "studyplans" },
    { icon: "🌐", label: "EMGS Status", id: "emgs" },
    { icon: "📁", label: "Reports",     id: "reports" },
  ],
};