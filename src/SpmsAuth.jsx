/**
 * SPMS — Smart Passport Management System
 * Auth Page (Login + Signup) + Role-based Dashboard
 *
 * ────────────────────────────────────────────────────────────
 *  SETUP INSTRUCTIONS
 * ────────────────────────────────────────────────────────────
 *  1. npm install @supabase/supabase-js
 *  2. Replace SUPABASE_URL and SUPABASE_ANON_KEY below with
 *     your project credentials from supabase.com → Settings → API
 *  3. In Supabase:
 *     • Enable Email/Password auth (Auth → Providers)
 *     • Create a `profiles` table:
 *         id         uuid  PK references auth.users(id)
 *         full_name  text
 *         student_id text
 *         role       text  (student | academic_advisor | admin | head_of_offshore)
 *         created_at timestamptz default now()
 *     • Add a Row Level Security policy so users can read/insert their own row.
 *  4. Add Google Font link to your index.html <head>:
 *     <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap" rel="stylesheet"/>
 * ────────────────────────────────────────────────────────────
 */

import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import Dashboard from "./DashboardRouter";
import NotificationsPage from "./pages/StudentNotifications";

// ── ⚙️  YOUR SUPABASE CREDENTIALS ─────────────────────────────
const SUPABASE_URL      = "https://zgbmlhaxngdohdcdljdo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_AkybeRPVbJtg30ltCwXeCA__gsJrYxv"; // ← paste your anon key here
// ──────────────────────────────────────────────────────────────

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ─── Inline styles (no Tailwind dependency) ───────────────────
const FONT = "'DM Sans', sans-serif";
const FONT_DISPLAY = "'Playfair Display', serif";

const C = {
  navy:    "#0b1f3a",
  navy2:   "#112d52",
  gold:    "#c8a84b",
  gold2:   "#e8c96e",
  white:   "#ffffff",
  muted:   "#7a8fa6",
  error:   "#e05252",
  success: "#3dbf7f",
};

const css = {
  page: {
    fontFamily: FONT,
    background: C.navy,
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },

  // ── card
  wrap: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: 480,
    padding: "20px",
    animation: "slideUp .55s cubic-bezier(.22,1,.36,1) both",
  },
  card: {
    background: "rgba(255,255,255,.048)",
    backdropFilter: "blur(24px)",
    WebkitBackdropFilter: "blur(24px)",
    border: "1px solid rgba(255,255,255,.10)",
    borderRadius: 16,
    padding: "38px 36px",
    boxShadow: "0 24px 64px rgba(0,0,0,.45)",
  },

  // ── brand
  badgeWrap: {
    textAlign: "center",
    marginBottom: 30,
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(200,168,75,.12)",
    border: "1px solid rgba(200,168,75,.28)",
    borderRadius: 50,
    padding: "5px 14px 5px 8px",
    marginBottom: 18,
  },
  badgeDot: {
    width: 8, height: 8,
    borderRadius: "50%",
    background: C.gold,
    boxShadow: `0 0 8px ${C.gold}`,
    animation: "blink 2s ease-in-out infinite",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: ".12em",
    textTransform: "uppercase",
    color: C.gold,
  },
  h1: {
    fontFamily: FONT_DISPLAY,
    fontSize: 30,
    fontWeight: 700,
    color: C.white,
    lineHeight: 1.18,
    letterSpacing: "-.4px",
  },
  sub: {
    marginTop: 8,
    fontSize: 13,
    color: C.muted,
    lineHeight: 1.55,
  },

  // ── tabs
  tabs: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 4,
    background: "rgba(0,0,0,.28)",
    borderRadius: 10,
    padding: 4,
    marginBottom: 28,
  },
  tabInactive: {
    background: "transparent",
    border: "none",
    borderRadius: 8,
    padding: "10px 0",
    fontFamily: FONT,
    fontSize: 14,
    fontWeight: 500,
    color: C.muted,
    cursor: "pointer",
    transition: "all .22s",
  },
  tabActive: {
    background: C.gold,
    border: "none",
    borderRadius: 8,
    padding: "10px 0",
    fontFamily: FONT,
    fontSize: 14,
    fontWeight: 700,
    color: C.navy,
    cursor: "pointer",
    boxShadow: "0 2px 14px rgba(200,168,75,.45)",
    transition: "all .22s",
  },

  // ── fields
  panelTitle: { fontSize: 17, fontWeight: 600, color: C.white, marginBottom: 4 },
  panelSub:   { fontSize: 13, color: C.muted, marginBottom: 26, lineHeight: 1.5 },
  field:      { marginBottom: 16 },
  label: {
    display: "block",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: ".09em",
    textTransform: "uppercase",
    color: C.muted,
    marginBottom: 7,
  },
  inputWrap: { position: "relative" },
  input: {
    width: "100%",
    background: "rgba(255,255,255,.07)",
    border: "1px solid rgba(255,255,255,.11)",
    borderRadius: 10,
    padding: "13px 14px 13px 40px",
    fontFamily: FONT,
    fontSize: 14,
    color: C.white,
    outline: "none",
    boxSizing: "border-box",
    transition: "border .2s, background .2s",
  },
  inputFocus: {
    borderColor: C.gold,
    background: "rgba(200,168,75,.07)",
  },
  inputIcon: {
    position: "absolute",
    left: 13,
    top: "50%",
    transform: "translateY(-50%)",
    opacity: .38,
    pointerEvents: "none",
  },
  pwBtn: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    opacity: .38,
    color: C.white,
    transition: "opacity .2s",
    padding: 2,
  },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },

  // ── alert
  alertBase: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    borderRadius: 10,
    padding: "12px 14px",
    fontSize: 13,
    fontWeight: 500,
    marginBottom: 18,
    animation: "fadeIn .25s ease",
  },
  alertError:   { background: "rgba(224,82,82,.14)",   border: "1px solid rgba(224,82,82,.38)",   color: "#ff8888" },
  alertSuccess: { background: "rgba(61,191,127,.12)",  border: "1px solid rgba(61,191,127,.33)",  color: "#70ffb8" },

  // ── button
  btnPrimary: {
    width: "100%",
    background: `linear-gradient(135deg, ${C.gold}, ${C.gold2})`,
    border: "none",
    borderRadius: 10,
    padding: "14px",
    fontFamily: FONT,
    fontSize: 15,
    fontWeight: 700,
    color: C.navy,
    cursor: "pointer",
    marginTop: 6,
    letterSpacing: ".02em",
    transition: "opacity .2s, transform .15s",
    position: "relative",
    overflow: "hidden",
  },
  btnDisabled: { opacity: .55, cursor: "not-allowed" },

  // ── footer
  footNote: {
    textAlign: "center",
    marginTop: 22,
    fontSize: 12,
    color: "rgba(122,143,166,.55)",
  },

  // ── dashboard
  dashPage: {
    fontFamily: FONT,
    background: C.navy,
    minHeight: "100vh",
    animation: "fadeIn .4s ease",
  },
  dashHeader: {
    background: "rgba(255,255,255,.04)",
    borderBottom: "1px solid rgba(255,255,255,.08)",
    padding: "0 32px",
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dashLogo: {
    fontFamily: FONT_DISPLAY,
    fontSize: 20,
    fontWeight: 700,
    color: C.white,
    letterSpacing: "-.3px",
  },
  dashBody: {
    maxWidth: 1060,
    margin: "0 auto",
    padding: "40px 32px",
  },
  dashWelcome: { marginBottom: 36 },
  dashH2: {
    fontFamily: FONT_DISPLAY,
    fontSize: 26,
    fontWeight: 700,
    color: C.white,
    marginBottom: 6,
  },
  dashGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(210px,1fr))",
    gap: 18,
  },
  dashCard: {
    background: "rgba(255,255,255,.045)",
    border: "1px solid rgba(255,255,255,.09)",
    borderRadius: 14,
    padding: "22px 20px",
    cursor: "pointer",
    transition: "transform .22s, border-color .22s, box-shadow .22s",
    position: "relative",
    overflow: "hidden",
  },
  cardIcon: {
    width: 44, height: 44,
    background: "rgba(200,168,75,.15)",
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    marginBottom: 14,
  },
  cardTitle: { fontSize: 14, fontWeight: 600, color: C.white, marginBottom: 4 },
  cardDesc:  { fontSize: 12, color: C.muted, lineHeight: 1.55 },

  avatar: {
    width: 36, height: 36,
    borderRadius: "50%",
    background: `linear-gradient(135deg, ${C.gold}, ${C.gold2})`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 700,
    color: C.navy,
    fontSize: 14,
  },
  logoutBtn: {
    background: "rgba(255,255,255,.07)",
    border: "1px solid rgba(255,255,255,.11)",
    borderRadius: 8,
    padding: "7px 15px",
    fontFamily: FONT,
    fontSize: 13,
    color: C.muted,
    cursor: "pointer",
    marginLeft: 12,
    transition: "all .2s",
  },
};

// ─── Tiny SVG icons ────────────────────────────────────────────
const Icon = {
  mail:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>,
  lock:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  user:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  id:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>,
  role:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  eyeOn:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  eyeOff: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
  warn:   <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  check:  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>,
};

// ─── Role config ───────────────────────────────────────────────
const ROLES = [
  { value: "student",           label: "Student" },

];

const ROLE_CARDS = {
  student: [
    { icon: "🪪", title: "My Visa Status",       desc: "View passport & visa expiry details and reminders." },
    { icon: "📄", title: "Request Letters",       desc: "Request attendance or supporting letters online.", badge: "New" },
    { icon: "📚", title: "Study Plan",            desc: "View AI-generated course plan for next semester." },
    { icon: "📥", title: "Download Documents",    desc: "Download approved letters in PDF format." },
    { icon: "🔔", title: "Notifications",         desc: "Stay updated on approvals and visa deadlines." },
    { icon: "👤", title: "My Profile",            desc: "Manage account info and passport details." },
  ],
  academic_advisor: [
    { icon: "✅", title: "Verify Results",        desc: "Review and approve student semester results." },
    { icon: "📋", title: "Study Plans",           desc: "Verify AI-generated probation study plans." },
    { icon: "👥", title: "Student Overview",      desc: "Monitor academic progress of your students." },
    { icon: "🔔", title: "Notifications",         desc: "Pending approvals and action items." },
  ],
  admin: [
    { icon: "📬", title: "Document Requests",     desc: "Approve attendance & supporting letter requests.", badge: "New" },
    { icon: "👤", title: "Manage Users",          desc: "Create, update or suspend user accounts." },
    { icon: "📊", title: "Generate Reports",      desc: "Export system reports in PDF or Excel format." },
    { icon: "📡", title: "Visa Reminders",        desc: "Send expiry reminders to students via email." },
    { icon: "🗂",  title: "All Submissions",       desc: "Track all document workflows centrally." },
  ],
  head_of_offshore: [
    { icon: "📊", title: "Dashboard Overview",    desc: "View statistical summaries and approval reports." },
    { icon: "📋", title: "Approve Study Plans",   desc: "Give final approval on probation study plans." },
    { icon: "🌐", title: "EMGS Compliance",       desc: "Monitor documentation compliance status." },
    { icon: "📁", title: "Reports",               desc: "Download management-level system reports." },
  ],
};

// ─── Background canvas (subtle animated passport pattern) ─────
function Background() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
      {/* gradient mesh */}
      <div style={{
        position: "absolute", inset: 0,
        background: `
          radial-gradient(ellipse 75% 55% at 112% 8%,  rgba(200,168,75,.16) 0%, transparent 58%),
          radial-gradient(ellipse 55% 75% at -8%  92%, rgba(200,168,75,.11) 0%, transparent 58%),
          linear-gradient(158deg, #0b1f3a 0%, #0e2848 55%, #0a1c2e 100%)
        `,
      }}/>
      {/* diagonal grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: .028,
        backgroundImage: `repeating-linear-gradient(45deg, ${C.gold} 0px, ${C.gold} 1px, transparent 1px, transparent 28px)`,
      }}/>
      {/* animated rings */}
      {[
        { w: 520, h: 520, top: "-160px", right: "-120px", delay: "0s" },
        { w: 360, h: 360, bottom: "-110px", left: "-90px", delay: "3s" },
        { w: 200, h: 200, top: "52%",   left: "8%",  delay: "5.5s" },
      ].map((r, i) => (
        <div key={i} style={{
          position: "absolute",
          width: r.w, height: r.h,
          top: r.top, right: r.right, bottom: r.bottom, left: r.left,
          borderRadius: "50%",
          border: "1px solid rgba(200,168,75,.14)",
          animation: `ringPulse 9s ease-in-out ${r.delay} infinite`,
        }}/>
      ))}
      <style>{`
        @keyframes ringPulse { 0%,100%{transform:scale(1);opacity:.14} 50%{transform:scale(1.07);opacity:.3} }
        @keyframes slideUp   { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
        @keyframes blink     { 0%,100%{opacity:1} 50%{opacity:.35} }
        @keyframes spin      { to{transform:rotate(360deg)} }
      `}</style>
    </div>
  );
}

// ─── Focused input wrapper ────────────────────────────────────
function Field({ label, icon, children }) {
  return (
    <div style={css.field}>
      <label style={css.label}>{label}</label>
      <div style={css.inputWrap}>
        <span style={css.inputIcon}>{icon}</span>
        {children}
      </div>
    </div>
  );
}

function TextInput({ id, type = "text", placeholder, value, onChange, onFocus, onBlur, focused }) {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      autoComplete="off"
      style={{ ...css.input, ...(focused ? css.inputFocus : {}) }}
    />
  );
}

function PasswordInput({ placeholder, value, onChange }) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <div style={css.inputWrap}>
      <span style={css.inputIcon}>{Icon.lock}</span>
      <input
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{ ...css.input, paddingRight: 40, ...(focused ? css.inputFocus : {}) }}
        autoComplete="current-password"
      />
      <button
        type="button"
        onClick={() => setShow(s => !s)}
        style={{ ...css.pwBtn, opacity: show ? .75 : .38 }}
      >
        {show ? Icon.eyeOff : Icon.eyeOn}
      </button>
    </div>
  );
}

// ─── Alert banner ─────────────────────────────────────────────
function Alert({ type, message }) {
  if (!message) return null;
  return (
    <div style={{ ...css.alertBase, ...(type === "error" ? css.alertError : css.alertSuccess) }}>
      {type === "error" ? Icon.warn : Icon.check}
      <span>{message}</span>
    </div>
  );
}

// ─── Dashboard card ───────────────────────────────────────────
function DashCard({ icon, title, desc, badge }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        ...css.dashCard,
        ...(hovered ? { transform: "translateY(-4px)", borderColor: "rgba(200,168,75,.38)", boxShadow: "0 14px 36px rgba(0,0,0,.35)" } : {}),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {badge && (
        <span style={{
          position: "absolute", top: 13, right: 13,
          background: C.gold, color: C.navy,
          fontSize: 9, fontWeight: 800, letterSpacing: ".08em",
          textTransform: "uppercase", padding: "2px 7px", borderRadius: 50,
        }}>{badge}</span>
      )}
      <div style={css.cardIcon}>{icon}</div>
      <div style={css.cardTitle}>{title}</div>
      <div style={css.cardDesc}>{desc}</div>
    </div>
  );
}

// ─── Main App Component ───────────────────────────────────────
export default function SPMSAuth() {
  const [tab,      setTab]      = useState("login");
  const [session,  setSession]  = useState(null);
  const [profile,  setProfile]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alert,    setAlert]    = useState({ type: "", msg: "" });

  // login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPw,    setLoginPw]    = useState("");

  // signup fields
  const [signupName,  setSignupName]  = useState("");
  const [signupId,    setSignupId]    = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPw,    setSignupPw]    = useState("");
  const [signupPw2,   setSignupPw2]   = useState("");
  const [signupRole,  setSignupRole]  = useState("student");

  const [focusedLogin, setFocusedLogin] = useState("");

  const showAlert = (type, msg) => setAlert({ type, msg });
  const clearAlert = () => setAlert({ type: "", msg: "" });

  // ── Load session on mount ──────────────────────────────────
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchProfile(session.user.id);
      else setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchProfile(session.user.id);
      else { setProfile(null); setLoading(false); }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (uid) => {
  try {
    let { data: profile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", uid)
      .maybeSingle();

    if (error) {
      console.error("Fetch error:", error);
    }

    // 🔥 If profile doesn't exist → create it
    if (!profile) {
      console.log("Creating profile...");

      const { data: newProfile, error: insertError } = await supabase
        .from("profiles")
        .insert({
          id: uid,
          full_name: "",
          role: "student"
        })
        .select()
        .single();

      if (insertError) {
        console.error("Insert error:", insertError);
        return null;
      }

      profile = newProfile;
    }

    setProfile(profile);

  } catch (err) {
    console.error("Unexpected error:", err);
    setProfile({ id: uid, full_name: "User", role: "student" });
  }

  setLoading(false);
}; 

  // ── LOGIN ─────────────────────────────────────────────────
  const handleLogin = async () => {
    clearAlert();
    if (!loginEmail || !loginPw) { showAlert("error", "Please enter your email and password."); return; }
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPw,
    });
    setSubmitting(false);
    if (error) showAlert("error", error.message);
    // success handled by onAuthStateChange
  };

  // ── SIGNUP ────────────────────────────────────────────────
  const handleSignup = async () => {
    clearAlert();
    if (!signupName || !signupEmail || !signupPw || !signupPw2 || !signupId) {
      showAlert("error", "Please fill in all fields."); return;
    }
    if (signupPw !== signupPw2) {
      showAlert("error", "Passwords do not match."); return;
    }
    if (signupPw.length < 6) {
      showAlert("error", "Password must be at least 6 characters."); return;
    }

    setSubmitting(true);

    const { data, error } = await supabase.auth.signUp({
      email: signupEmail.trim(),
      password: signupPw,
    });

    if (error) { setSubmitting(false); showAlert("error", error.message); return; }

    // Insert profile row
    if (data.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        id:         data.user.id,
        full_name:  signupName.trim(),
        student_id: signupId.trim(),
        role:       signupRole,
      });
      if (profileError) console.warn("Profile insert error:", profileError.message);
    }

    setSubmitting(false);
    showAlert("success", "Account created! Check your email to confirm, then sign in.");
    setTab("login");
    setSignupName(""); setSignupId(""); setSignupEmail(""); setSignupPw(""); setSignupPw2("");
  };

  // ── LOGOUT ────────────────────────────────────────────────
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  // ── Render: loading ───────────────────────────────────────
  if (loading) {
    return (
      <div style={{ ...css.page, flexDirection: "column", gap: 16 }}>
        <Background />
        <div style={{ zIndex: 1, width: 32, height: 32, border: "3px solid rgba(200,168,75,.3)", borderTopColor: C.gold, borderRadius: "50%", animation: "spin .7s linear infinite" }}/>
        <p style={{ zIndex: 1, color: C.muted, fontSize: 13 }}>Loading SPMS…</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // ── Render: dashboard ─────────────────────────────────────
  if (session) {
    return <Dashboard profile={profile || { full_name: "User", role: "student", student_id: "" }} onLogout={handleLogout} />;
  }

  // ── Render: auth ──────────────────────────────────────────
  return (
    <div style={css.page}>
      <Background />

      <div style={css.wrap}>
        {/* Brand */}
        <div style={css.badgeWrap}>
          <div style={css.badge}>
            <span style={css.badgeDot} />
            <span style={css.badgeText}>USM · School of Computer Sciences</span>
          </div>
          <h1 style={css.h1}>
            Smart <span style={{ color: C.gold }}>Passport</span>
            <br />Management System
          </h1>
          <p style={css.sub}>
            Centralised visa &amp; document management<br />for international students
          </p>
        </div>

        {/* Card */}
        <div style={css.card}>
          {/* Tabs */}
          <div style={css.tabs}>
            {["login", "signup"].map(t => (
              <button
                key={t}
                style={tab === t ? css.tabActive : css.tabInactive}
                onClick={() => { setTab(t); clearAlert(); }}
              >
                {t === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>

          {/* Alert */}
          <Alert type={alert.type} message={alert.msg} />

          {/* ── LOGIN ── */}
          {tab === "login" && (
            <div style={{ animation: "fadeIn .3s ease" }}>
              <p style={css.panelTitle}>Welcome back</p>
              <p style={css.panelSub}>Sign in to access your SPMS dashboard.</p>

              <Field label="Email Address" icon={Icon.mail}>
                <input
                  type="email"
                  placeholder="student@usm.my"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  onFocus={() => setFocusedLogin("email")}
                  onBlur={() => setFocusedLogin("")}
                  onKeyDown={e => e.key === "Enter" && handleLogin()}
                  style={{ ...css.input, ...(focusedLogin === "email" ? css.inputFocus : {}) }}
                  autoComplete="email"
                />
              </Field>

              <div style={css.field}>
                <label style={css.label}>Password</label>
                <PasswordInput
                  placeholder="••••••••"
                  value={loginPw}
                  onChange={e => setLoginPw(e.target.value)}
                />
              </div>

              <button
                style={{ ...css.btnPrimary, ...(submitting ? css.btnDisabled : {}) }}
                onClick={handleLogin}
                disabled={submitting}
              >
                {submitting
                  ? <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      <span style={{ width: 15, height: 15, border: "2px solid rgba(11,31,58,.3)", borderTopColor: C.navy, borderRadius: "50%", animation: "spin .6s linear infinite", display: "inline-block" }}/>
                      Signing in…
                    </span>
                  : "Sign In to SPMS"
                }
              </button>
            </div>
          )}

          {/* ── SIGNUP ── */}
          {tab === "signup" && (
            <div style={{ animation: "fadeIn .3s ease" }}>
              <p style={css.panelTitle}>Create your account</p>
              <p style={css.panelSub}>Register to manage your passport &amp; visa documents.</p>

              <div style={css.row2}>
                <Field label="Full Name" icon={Icon.user}>
                  <input
                    type="text"
                    placeholder="Ahmad Haqim"
                    value={signupName}
                    onChange={e => setSignupName(e.target.value)}
                    style={css.input}
                  />
                </Field>
                <Field label="Student ID" icon={Icon.id}>
                  <input
                    type="text"
                    placeholder="160352"
                    value={signupId}
                    onChange={e => setSignupId(e.target.value)}
                    style={css.input}
                  />
                </Field>
              </div>

              <Field label="Email Address" icon={Icon.mail}>
                <input
                  type="email"
                  placeholder="student@usm.my"
                  value={signupEmail}
                  onChange={e => setSignupEmail(e.target.value)}
                  style={css.input}
                  autoComplete="email"
                />
              </Field>

              <Field label="Role" icon={Icon.role}>
                <select
                  value={signupRole}
                  onChange={e => setSignupRole(e.target.value)}
                  style={{ ...css.input, cursor: "pointer" }}
                >
                  {ROLES.map(r => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </Field>

              <div style={css.row2}>
                <div style={css.field}>
                  <label style={css.label}>Password</label>
                  <PasswordInput
                    placeholder="Min. 6 characters"
                    value={signupPw}
                    onChange={e => setSignupPw(e.target.value)}
                  />
                </div>
                <div style={css.field}>
                  <label style={css.label}>Confirm Password</label>
                  <PasswordInput
                    placeholder="Repeat password"
                    value={signupPw2}
                    onChange={e => setSignupPw2(e.target.value)}
                  />
                </div>
              </div>

              <button
                style={{ ...css.btnPrimary, ...(submitting ? css.btnDisabled : {}) }}
                onClick={handleSignup}
                disabled={submitting}
              >
                {submitting
                  ? <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      <span style={{ width: 15, height: 15, border: "2px solid rgba(11,31,58,.3)", borderTopColor: C.navy, borderRadius: "50%", animation: "spin .6s linear infinite", display: "inline-block" }}/>
                      Creating account…
                    </span>
                  : "Create Account"
                }
              </button>
            </div>
          )}

          <p style={css.footNote}>
            Academic Session 2025/2026 &nbsp;·&nbsp; <strong style={{ color: C.gold }}>SPMS v1.0</strong>
          </p>
        </div>
      </div>

      {/* global keyframes injected once */}
      <style>{`
        @keyframes slideUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes blink   { 0%,100%{opacity:1} 50%{opacity:.35} }
        @keyframes spin    { to{transform:rotate(360deg)} }
        input::placeholder { color: rgba(255,255,255,.22) !important; }
        select option      { background: #112d52; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}