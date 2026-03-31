'use client';

import React, { useState, useEffect, useCallback } from "react";
import { C, FONT_DISPLAY, NAV_ITEMS, ROLE_LABELS } from "../theme";
import { DashboardShell, StatCard, StatusPill, ActionBtn, Panel } from "../components/ui";
import ProfilePage from "../pages/ProfilePage";
import NotificationsPage from "../pages/StudentNotifications";
import StudyPlanPage from "../pages/StudyPlanPage";
import { generateLetterPDF } from "../utils/pdfGenerator";
import { supabase } from "../supabaseClient";

/* ───────── Helpers ───────── */
function daysUntil(dateStr) {
  if (!dateStr) return 0;
  return Math.ceil((new Date(dateStr) - new Date()) / 86400000);
}
function visaColor(d) { return d < 0 ? C.red : d < 30 ? C.red : d < 90 ? C.orange : C.green; }
function visaBg(d)    { return d < 0 ? C.redBg : d < 30 ? C.redBg : d < 90 ? C.orangeBg : C.greenBg; }

/* ───────── Component ───────── */

export default function StudentDashboard({ profile, onLogout }) {
  const [requests,  setRequests]  = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [activeNav, setActiveNav] = useState("dashboard");

  /* ── 1. fetchRequests defined FIRST ── */
  const fetchRequests = useCallback(async () => {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user?.id) return;

    const { data } = await supabase
      .from("requests")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    setRequests(data || []);
  }, []);

  /* ── 2. createRequest uses fetchRequests — defined after it ── */
  const createRequest = useCallback(async (type) => {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) return;

    const { data: existing } = await supabase
      .from("requests")
      .select("id")
      .eq("user_id", userId)
      .eq("type", type)
      .eq("status", "pending")
      .maybeSingle();

    if (existing) {
      alert(`You already have a pending ${type} request.`);
      return;
    }

    const { error } = await supabase
      .from("requests")
      .insert({ user_id: userId, type });

    if (error) {
      console.error(error);
      alert("Request failed: " + error.message);
      return;
    }

    alert("Request submitted successfully!");
    fetchRequests();
  }, [fetchRequests]);

  const fetchNotifications = useCallback(async () => {
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user?.id) return;

  const { data } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false });

  setNotifications(data || []);
}, []);

  /* ── 3. useEffect last ── */
  useEffect(() => {
    if (!profile?.phone || !profile?.passport_number) {
      setActiveNav("profile");
    }
    fetchRequests();
    fetchNotifications();
  }, [profile, fetchRequests]);

  /* ───────── DATA FROM PROFILE ───────── */
  const visaExpiry  = profile?.passport_expiry;
  const days        = daysUntil(visaExpiry);
  const vColor      = visaColor(days);
  const gpa         = parseFloat(profile?.current_gpa) || 0;
  const cgpa        = parseFloat(profile?.cgpa) || 0;
  const isProbation = gpa < 2.0;

  /* ───────── PROFILE PAGE ROUTE ───────── */
  if (activeNav === "profile") {
    return (
      <DashboardShell
        profile={profile}
        roleLabel={ROLE_LABELS.student}
        navItems={NAV_ITEMS.student}
        onLogout={onLogout}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      >
        <ProfilePage profile={profile} onSaved={() => setActiveNav("dashboard")} />
      </DashboardShell>
    );
  }

  /* ───────── NOTIFICATIONS PAGE ROUTE ───────── */
if (activeNav === "notifications") {
  return (
    <DashboardShell
      profile={profile}
      roleLabel={ROLE_LABELS.student}
      navItems={NAV_ITEMS.student}
      onLogout={onLogout}
      activeNav={activeNav}
      setActiveNav={setActiveNav}
    >
      <NotificationsPage
        profile={profile}
        onLogout={onLogout}
      />
    </DashboardShell>
  );
}


/* ───────── STUDYPLAN PAGE ROUTE ───────── */
if (activeNav === "studyplan") {
  return (
    <DashboardShell
      profile={profile}
      roleLabel={ROLE_LABELS.student}
      navItems={NAV_ITEMS.student}
      onLogout={onLogout}
      activeNav={activeNav}
      setActiveNav={setActiveNav}
    >
      <StudyPlanPage            // ✅ CORRECT
        profile={profile}
      />
    </DashboardShell>
  );
}


const downloadLetter = async (notif) => {
  const { data: request, error: reqErr } = await supabase
    .from("requests")
    .select("*")
    .eq("id", notif.letter_request_id)
    .single();

  if (reqErr) {
    console.error(reqErr);
    alert("Failed to get request");
    return;
  }

  const { data: profileData, error: profErr } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", request.user_id)
    .single();

  if (profErr) {
    console.error(profErr);
    alert("Failed to get profile");
    return;
  }

  generateLetterPDF(request, profileData);
};
  /* ───────── UI ───────── */
  return (
    <DashboardShell
      profile={profile}
      roleLabel={ROLE_LABELS.student}
      navItems={NAV_ITEMS.student}
      onLogout={onLogout}
      activeNav={activeNav}
      setActiveNav={setActiveNav}
    >
      {/* Welcome */}
      <div style={{
        background: C.white,
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: "24px 28px",
        marginBottom: 24,
      }}>
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: C.navy, marginBottom: 6 }}>
          Welcome, {profile?.full_name || "Student"}
        </h2>
        <p style={{ fontSize: 13, color: C.muted }}>
          Student ID: {profile?.student_id || "—"} · Academic Year 2025/2026
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "flex", gap: 18, marginBottom: 24, flexWrap: "wrap" }}>

        <StatCard title="Visa Status" accent={vColor}>
          <div style={{ fontSize: 26, fontWeight: 700, color: vColor, fontFamily: FONT_DISPLAY }}>
            {days > 0 ? `${days} days` : "Expired"}
          </div>
          <div style={{ fontSize: 12, color: C.muted }}>
            Expires: {visaExpiry || "—"}
          </div>
        </StatCard>

        <StatCard title="Academic Status" accent={isProbation ? C.red : C.green}>
          <div style={{ fontSize: 26, fontWeight: 700, color: isProbation ? C.red : C.green, fontFamily: FONT_DISPLAY }}>
            {gpa.toFixed(2)} GPA
          </div>
          <div style={{ fontSize: 13, color: C.muted, marginBottom: 8 }}>
            CGPA: {cgpa.toFixed(2)}
          </div>
          <StatusPill
            label={isProbation ? "Probation" : "Good Standing"}
            color={isProbation ? C.red : C.green}
            bg={isProbation ? C.redBg : C.greenBg}
          />
        </StatCard>

        <StatCard title="Semester" accent={C.gold}>
          <div style={{ fontSize: 24, fontWeight: 700, color: C.gold, fontFamily: FONT_DISPLAY }}>
            {profile?.semester || "—"}
          </div>
          <div style={{ fontSize: 12, color: C.muted }}>
            Programme: {profile?.programme || "—"}
          </div>
        </StatCard>

      </div>

      {/* Quick Actions */}
      <Panel title="Quick Actions">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 12,
        }}>
          <ActionBtn label="Request Attendance Letter" icon="📄" variant="primary"   onClick={() => createRequest("attendance")} />
          <ActionBtn label="Request Supporting Letter" icon="📋" variant="secondary" onClick={() => createRequest("supporting")} />
          <ActionBtn label="Upload Semester Result"    icon="📤" variant="secondary" />
          <ActionBtn label="Update Profile"            icon="👤" variant="secondary" onClick={() => setActiveNav("profile")} />
        </div>
      </Panel>

      {/* My Requests */}
      <div style={{ marginTop: 20 }}>
        <Panel title="My Requests">
          {requests.length === 0 ? (
            <div style={{ color: C.muted, fontSize: 13, padding: "8px 0" }}>No requests yet.</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {requests.map(r => (
                <div key={r.id} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  background: C.bg, border: `1px solid ${C.border}`,
                  borderRadius: 10, padding: "12px 16px",
                }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.navy, textTransform: "capitalize" }}>
                      {r.type === "attendance" ? "Attendance Letter" : "Supporting Letter"}
                    </div>
                    <div style={{ fontSize: 11, color: C.muted }}>
                      {new Date(r.created_at).toLocaleDateString("en-MY", { day: "2-digit", month: "short", year: "numeric" })}
                    </div>
                  </div>
                  <StatusPill
                    label={r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                    color={r.status === "approved" ? C.green : r.status === "rejected" ? C.red : C.orange}
                    bg={r.status === "approved" ? C.greenBg : r.status === "rejected" ? C.redBg : C.orangeBg}
                  />
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>

    </DashboardShell>
  );
}