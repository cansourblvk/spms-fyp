// src/dashboards/AdminDashboard.jsx
'use client';

import React, { useState, useEffect, useCallback } from "react";
import { C, FONT_DISPLAY, NAV_ITEMS, ROLE_LABELS } from "../theme";
import { DashboardShell, MetricTile, ActionBtn, Panel } from "../components/ui";
import { supabase } from "../supabaseClient";

/* ─────────────────────────────────────────
   Constants
───────────────────────────────────────── */

const REQUEST_LABELS = {
  attendance: "Attendance Letter",
  supporting: "Supporting Letter",
};

const STATUS_STYLE = {
  pending:  { color: "#854F0B", bg: "#FAEEDA", label: "Pending"  },
  approved: { color: "#0F6E56", bg: "#E1F5EE", label: "Approved" },
  rejected: { color: "#A32D2D", bg: "#FCEBEB", label: "Rejected" },
};

/* ─────────────────────────────────────────
   PDF Generator
───────────────────────────────────────── */
function generateLetterPDF(request, profile) {
  const today = new Date().toLocaleDateString("en-MY", {
    day: "2-digit", month: "long", year: "numeric",
  });

  const isAttendance = request.type === "attendance";
  const title = isAttendance ? "Letter of Attendance Confirmation" : "Supporting Letter";

  const body = isAttendance
    ? `This is to certify that <strong>${profile.full_name}</strong> (Student ID: ${profile.student_id || "—"}) is a registered student of this institution, currently enrolled in the <strong>${profile.programme || "—"}</strong> programme, Semester ${profile.semester || "—"}, for the Academic Year ${profile.academic_year || "2025/2026"}.<br/><br/>This letter is issued upon the student's request for official purposes.`
    : `This letter is issued in support of <strong>${profile.full_name}</strong> (Student ID: ${profile.student_id || "—"}), who is currently pursuing the <strong>${profile.programme || "—"}</strong> programme at this institution.<br/><br/>The student is in good standing and this letter is provided for any official purposes as required.`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>${title}</title>
  <style>
    body { font-family: 'Georgia', serif; margin: 60px 80px; color: #1a1a1a; font-size: 14px; line-height: 1.8; }
    .header { text-align: center; border-bottom: 2px solid #1a2744; padding-bottom: 16px; margin-bottom: 32px; }
    .logo { font-size: 22px; font-weight: 700; color: #1a2744; letter-spacing: 2px; }
    .logo span { color: #c9a227; }
    .sub { font-size: 12px; color: #666; margin-top: 4px; }
    h2 { text-align: center; font-size: 16px; text-transform: uppercase; letter-spacing: 1px; color: #1a2744; margin: 0 0 28px; }
    .ref { font-size: 12px; color: #888; margin-bottom: 24px; }
    .body { margin-bottom: 40px; }
    .signature { margin-top: 60px; }
    .sig-line { border-top: 1px solid #1a2744; width: 200px; margin-top: 40px; padding-top: 6px; font-size: 13px; }
    .footer { margin-top: 60px; border-top: 1px solid #ddd; padding-top: 12px; font-size: 11px; color: #999; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo"><span>SP</span>MS</div>
    <div class="sub">Smart Passport Management System · Official Document</div>
  </div>
  <p class="ref">Ref: SPMS/${request.type.toUpperCase()}/${request.id?.slice(0,8).toUpperCase()} &nbsp;|&nbsp; Date: ${today}</p>
  <h2>${title}</h2>
  <div class="body">
    <p>To Whom It May Concern,</p>
    <p>${body}</p>
    <p>Should you require further information, please do not hesitate to contact the administration office.</p>
    <p>Thank you.</p>
  </div>
  <div class="signature">
    <p>Yours sincerely,</p>
    <div class="sig-line">
      Administrator<br/>SPMS Administration Office
    </div>
  </div>
  <div class="footer">This letter was generated electronically by SPMS and is valid without a physical signature.</div>
</body>
</html>`;

  const win = window.open("", "_blank");
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 500);
}

/* ─────────────────────────────────────────
   Toast
───────────────────────────────────────── */
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 9999,
      background: toast.type === "error" ? "#c0392b" : "#1a2744",
      color: "#fff", padding: "12px 20px", borderRadius: 10,
      fontSize: 13.5, fontWeight: 500, pointerEvents: "none",
      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
    }}>
      {toast.msg}
    </div>
  );
}

/* ─────────────────────────────────────────
   Main Component
───────────────────────────────────────── */
export default function AdminDashboard({ profile, onLogout }) {
  const [activeNav, setActiveNav] = useState("dashboard");

  const [requests, setRequests]               = useState([]);
  const [profiles, setProfiles]               = useState({});
  const [metrics, setMetrics]                 = useState({ pending: 0, approvedToday: 0, expiringVisas: 0, totalStudents: 0 });
  const [expiringVisas, setExpiringVisas]     = useState([]);
  const [loading, setLoading]                 = useState(true);
  const [actionLoading, setActionLoading]     = useState(null);
  const [reminderLoading, setReminderLoading] = useState(null); // tracks which student is being emailed
  const [toast, setToast]                     = useState(null);
  const [filter, setFilter]                   = useState("pending");

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  /* ─────────────────────────────────────────
     VISA REMINDER — core email sender
     triggerType: "manual" | "30days" | "15days"
  ───────────────────────────────────────── */
  const sendVisaReminderEmail = useCallback(async (student, triggerType = "manual") => {
    /*
      Calls the Supabase Edge Function: send-visa-reminder
      The Edge Function handles the actual email delivery (Resend / SMTP).
      See: /supabase/functions/send-visa-reminder/index.ts (provided separately)
    */
    const { data, error } = await supabase.functions.invoke("send-visa-reminder", {
      body: {
        studentId:    student.id,
        studentName:  student.full_name,
        studentEmail: student.email,
        passportExpiry: student.passport_expiry,
        daysLeft:     student.days,
        triggerType,  // "manual" | "30days" | "15days"
      },
    });

    if (error) throw new Error(error.message || "Edge function failed");
    return data;
  }, []);

  /* ─────────────────────────────────────────
     Log reminder to DB so we don't double-send
  ───────────────────────────────────────── */
  const logReminderSent = useCallback(async (studentId, triggerType) => {
    await supabase.from("visa_reminders").insert({
      user_id:      studentId,
      trigger_type: triggerType,        // "manual" | "30days" | "15days"
      sent_at:      new Date().toISOString(),
    });
  }, []);

  /* ─────────────────────────────────────────
     Check which auto-reminders were already sent
     Returns Set of "<userId>-<triggerType>"
  ───────────────────────────────────────── */
  const fetchSentReminders = useCallback(async (studentIds) => {
    if (!studentIds.length) return new Set();

    const { data } = await supabase
      .from("visa_reminders")
      .select("user_id, trigger_type")
      .in("user_id", studentIds)
      .in("trigger_type", ["30days", "15days"]);

    const sent = new Set();
    (data || []).forEach(r => sent.add(`${r.user_id}-${r.trigger_type}`));
    return sent;
  }, []);

  /* ─────────────────────────────────────────
     Manual reminder — triggered by admin click
  ───────────────────────────────────────── */
  const handleManualReminder = async (student) => {
    setReminderLoading(student.id);
    try {
      // Fetch email from auth.users via profiles table (email stored in profiles or auth)
      const { data: profileData } = await supabase
        .from("profiles")
        .select("email, full_name, passport_expiry")
        .eq("id", student.id)
        .single();

      const enriched = { ...student, email: profileData?.email };

      await sendVisaReminderEmail(enriched, "manual");
      await logReminderSent(student.id, "manual");
      showToast(`Reminder sent to ${student.full_name}`);
    } catch (err) {
      console.error(err);
      showToast("Failed to send reminder: " + err.message, "error");
    } finally {
      setReminderLoading(null);
    }
  };

  /* ─────────────────────────────────────────
     Auto reminder — fires during fetchAll
     Sends once at 30-day mark, once at 15-day mark
  ───────────────────────────────────────── */
  const runAutoReminders = useCallback(async (expiringList) => {
    // Only students within auto-trigger windows
    const targets30 = expiringList.filter(s => s.days >= 28 && s.days <= 30);
    const targets15 = expiringList.filter(s => s.days >= 13 && s.days <= 15);

    const allTargets = [...targets30, ...targets15];
    if (!allTargets.length) return;

    const allIds   = allTargets.map(s => s.id);
    const alreadySent = await fetchSentReminders(allIds);

    for (const student of targets30) {
      const key = `${student.id}-30days`;
      if (alreadySent.has(key)) continue;

      try {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("email")
          .eq("id", student.id)
          .single();

        const enriched = { ...student, email: profileData?.email };
        await sendVisaReminderEmail(enriched, "30days");
        await logReminderSent(student.id, "30days");
        console.log(`[Auto Reminder] 30-day reminder sent → ${student.full_name}`);
      } catch (err) {
        console.error(`[Auto Reminder] Failed for ${student.full_name}:`, err.message);
      }
    }

    for (const student of targets15) {
      const key = `${student.id}-15days`;
      if (alreadySent.has(key)) continue;

      try {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("email")
          .eq("id", student.id)
          .single();

        const enriched = { ...student, email: profileData?.email };
        await sendVisaReminderEmail(enriched, "15days");
        await logReminderSent(student.id, "15days");
        console.log(`[Auto Reminder] 15-day reminder sent → ${student.full_name}`);
      } catch (err) {
        console.error(`[Auto Reminder] Failed for ${student.full_name}:`, err.message);
      }
    }
  }, [sendVisaReminderEmail, fetchSentReminders, logReminderSent]);

  /* ─────────────────────────────────────────
     Fetch all data + trigger auto reminders
  ───────────────────────────────────────── */
  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const { data: reqs, error: reqErr } = await supabase
        .from("requests")
        .select("*, profiles(full_name, student_id, programme, semester, academic_year, passport_expiry, current_gpa)")
        .order("created_at", { ascending: false });

      if (reqErr) throw reqErr;

      const { data: allProfiles, error: profErr } = await supabase
        .from("profiles")
        .select("id, full_name, student_id, passport_expiry, email, role")
        .eq("role", "student");

      if (profErr) throw profErr;

      const profileMap = {};
      (allProfiles || []).forEach(p => { profileMap[p.id] = p; });
      setProfiles(profileMap);

      const today = new Date();
      const todayStr = today.toISOString().slice(0, 10);

      const expiring = (allProfiles || [])
        .filter(p => p.passport_expiry)
        .map(p => ({
          ...p,
          days: Math.ceil((new Date(p.passport_expiry) - today) / 86400000),
        }))
        .filter(p => p.days >= 0 && p.days <= 90)
        .sort((a, b) => a.days - b.days);

      setExpiringVisas(expiring);
      setRequests(reqs || []);

      const pending = (reqs || []).filter(r => r.status === "pending").length;
      const approvedToday = (reqs || []).filter(r =>
        r.status === "approved" && r.updated_at?.slice(0, 10) === todayStr
      ).length;

      setMetrics({
        pending,
        approvedToday,
        expiringVisas: expiring.length,
        totalStudents: (allProfiles || []).length,
      });

      // ── Fire auto reminders after data is ready ──
      await runAutoReminders(expiring);

    } catch (err) {
      showToast("Failed to load data.", "error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [runAutoReminders]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  /* ── Approve / Reject ── */
  const handleAction = async (request, action) => {
    setActionLoading(request.id + action);
    try {
      const newStatus = action === "approve" ? "approved" : "rejected";

      const { error: updateErr } = await supabase
        .from("requests")
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq("id", request.id);

      if (updateErr) throw updateErr;

      if (action === "approve") {
        const reqProfile = request.profiles || profiles[request.user_id];
        const letterLabel = REQUEST_LABELS[request.type] || request.type;

        const { error: notifErr } = await supabase
          .from("notifications")
          .insert({
            user_id: request.user_id,
            type: "letter_ready",
            title: `${letterLabel} Approved`,
            message: `Your request for a ${letterLabel} has been approved. You can now download your letter.`,
            letter_request_id: request.id,
            is_read: false,
            created_at: new Date().toISOString(),
          });

        if (notifErr) {
          console.error("NOTIFICATION ERROR FULL:", notifErr);
          showToast("Notification failed: " + notifErr.message, "error");
        }
      }

      showToast(
        action === "approve"
          ? "Request approved and student notified."
          : "Request rejected."
      );

      fetchAll();
    } catch (err) {
      console.error("FULL ERROR:", err);
      showToast(err.message || "Action failed", "error");
    } finally {
      setActionLoading(null);
    }
  };

  /* ── Re-download PDF for already approved request ── */
  const handleDownload = (request) => {
    const reqProfile = request.profiles || profiles[request.user_id];
    if (!reqProfile) { showToast("Student profile not found.", "error"); return; }
    generateLetterPDF(request, reqProfile);
  };

  /* ── Filtered requests ── */
  const filtered = filter === "all"
    ? requests
    : requests.filter(r => r.status === filter);

  const metricTiles = [
    { label: "Pending Requests", value: metrics.pending,       color: C.orange, bg: C.orangeBg, icon: "📬" },
    { label: "Approved Today",   value: metrics.approvedToday, color: C.green,  bg: C.greenBg,  icon: "✅" },
    { label: "Expiring Visas",   value: metrics.expiringVisas, color: C.red,    bg: C.redBg,    icon: "⚠️" },
    { label: "Total Students",   value: metrics.totalStudents, color: C.navy,   bg: C.bgDeep,   icon: "👥" },
  ];

  /* ─────────────────────────────────────────
     Render
  ───────────────────────────────────────── */
  return (
    <DashboardShell
      profile={profile}
      roleLabel={ROLE_LABELS.admin}
      navItems={NAV_ITEMS.admin}
      onLogout={onLogout}
      activeNav={activeNav}
      setActiveNav={setActiveNav}
    >
      <Toast toast={toast} />

      {/* Metric tiles */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
        gap: 16, marginBottom: 24,
      }}>
        {metricTiles.map((m, i) => <MetricTile key={i} {...m} />)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>

        {/* Quick Actions */}
        <Panel title="Quick Actions">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <ActionBtn icon="📬" label="Review Pending Requests" variant="primary"
              onClick={() => setFilter("pending")} />
            <ActionBtn icon="📊" label="View All Requests" variant="secondary"
              onClick={() => setFilter("all")} />
            <ActionBtn icon="📡" label="Refresh Data" variant="secondary"
              onClick={fetchAll} />
          </div>
        </Panel>

        {/* Expiring Visas — with manual reminder buttons */}
        <Panel title="Expiring Visas Soon">
          {loading ? (
            <div style={{ color: C.muted, fontSize: 13 }}>Loading...</div>
          ) : expiringVisas.length === 0 ? (
            <div style={{ color: C.muted, fontSize: 13 }}>No visas expiring within 90 days.</div>
          ) : (
            <>
              {/* Auto-reminder legend */}
              <div style={{
                display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap",
              }}>
                <span style={{
                  fontSize: 11, color: "#0F6E56", background: "#E1F5EE",
                  borderRadius: 6, padding: "2px 8px", fontWeight: 500,
                }}>
                  ✅ Auto-reminders active at 30d &amp; 15d
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {expiringVisas.map((v, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    background: v.days < 30 ? C.redBg : C.orangeBg,
                    border: `1px solid ${v.days < 30 ? C.red : C.orange}25`,
                    borderRadius: 8, padding: "10px 14px",
                    gap: 8,
                  }}>
                    {/* Student info */}
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
                      <span style={{ fontSize: 14 }}>⚠️</span>
                      <div>
                        <div style={{ fontSize: 13, color: C.navy, fontWeight: 500 }}>
                          {v.full_name || "—"}
                        </div>
                        <div style={{ fontSize: 11, color: C.muted }}>
                          ID: {v.student_id || "—"} · Expires: {v.passport_expiry}
                        </div>
                      </div>
                    </div>

                    {/* Days badge + manual send button */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{
                        fontSize: 12, fontWeight: 700,
                        color: v.days < 30 ? C.red : C.orange,
                        whiteSpace: "nowrap",
                      }}>
                        {v.days}d left
                      </span>

                      {/* Manual reminder button */}
                      <button
                        onClick={() => handleManualReminder(v)}
                        disabled={reminderLoading === v.id}
                        title="Send visa renewal reminder email"
                        style={{
                          padding: "5px 10px",
                          borderRadius: 6,
                          border: "1px solid #c3d0e8",
                          background: "#fff",
                          color: "#1a2744",
                          fontSize: 11,
                          fontWeight: 600,
                          cursor: reminderLoading === v.id ? "not-allowed" : "pointer",
                          opacity: reminderLoading === v.id ? 0.5 : 1,
                          display: "flex", alignItems: "center", gap: 4,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {reminderLoading === v.id ? "Sending…" : "📧 Remind"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </Panel>
      </div>

      {/* Document Requests */}
      <Panel
        title="Document Requests"
        action={
          <div style={{ display: "flex", gap: 6 }}>
            {["pending", "approved", "rejected", "all"].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: "4px 12px", borderRadius: 99, fontSize: 11, fontWeight: 600,
                cursor: "pointer", border: "none",
                background: filter === f ? "#1a2744" : "#f0f2f5",
                color: filter === f ? "#fff" : C.muted,
                textTransform: "capitalize",
              }}>
                {f}
              </button>
            ))}
          </div>
        }
      >
        {loading ? (
          <div style={{ color: C.muted, fontSize: 13, padding: "12px 0" }}>Loading requests...</div>
        ) : filtered.length === 0 ? (
          <div style={{ color: C.muted, fontSize: 13, padding: "12px 0" }}>
            No {filter === "all" ? "" : filter} requests found.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.map(r => {
              const reqProfile = r.profiles;
              const statusStyle = STATUS_STYLE[r.status] || STATUS_STYLE.pending;
              const letterLabel = REQUEST_LABELS[r.type] || r.type;
              const submittedDate = r.created_at
                ? new Date(r.created_at).toLocaleDateString("en-MY", { day: "2-digit", month: "short", year: "numeric" })
                : "—";
              const isActing = actionLoading === r.id + "approve" || actionLoading === r.id + "reject";

              return (
                <div key={r.id} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  flexWrap: "wrap", gap: 10,
                  background: "#f7f9fc",
                  border: "0.5px solid #dde2ec",
                  borderRadius: 10, padding: "12px 16px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: "#FAEEDA", border: "1px solid #EF9F2730",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16, flexShrink: 0,
                    }}>
                      {r.type === "attendance" ? "📄" : "📋"}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>
                        {reqProfile?.full_name || "Unknown Student"}
                      </div>
                      <div style={{ fontSize: 11, color: C.muted }}>
                        {letterLabel} · {submittedDate}
                      </div>
                      {reqProfile?.programme && (
                        <div style={{ fontSize: 11, color: C.muted }}>
                          {reqProfile.programme.split("(")[0].trim()} · {reqProfile.semester || "—"}
                        </div>
                      )}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{
                      fontSize: 11, fontWeight: 600, padding: "3px 10px",
                      borderRadius: 99, background: statusStyle.bg, color: statusStyle.color,
                    }}>
                      {statusStyle.label}
                    </span>

                    {r.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleAction(r, "approve")}
                          disabled={isActing}
                          style={{
                            padding: "6px 14px", borderRadius: 7, border: "none",
                            background: "#E1F5EE", color: "#0F6E56",
                            fontSize: 12, fontWeight: 600, cursor: "pointer",
                            opacity: isActing ? 0.6 : 1,
                          }}>
                          {actionLoading === r.id + "approve" ? "..." : "Approve"}
                        </button>
                        <button
                          onClick={() => handleAction(r, "reject")}
                          disabled={isActing}
                          style={{
                            padding: "6px 14px", borderRadius: 7, border: "none",
                            background: "#FCEBEB", color: "#A32D2D",
                            fontSize: 12, fontWeight: 600, cursor: "pointer",
                            opacity: isActing ? 0.6 : 1,
                          }}>
                          {actionLoading === r.id + "reject" ? "..." : "Reject"}
                        </button>
                      </>
                    )}

                    {r.status === "approved" && (
                      <button
                        onClick={() => handleDownload(r)}
                        style={{
                          padding: "6px 14px", borderRadius: 7,
                          border: "1px solid #dde2ec",
                          background: "#fff", color: "#1a2744",
                          fontSize: 12, fontWeight: 600, cursor: "pointer",
                        }}>
                        ↓ Download PDF
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Panel>
    </DashboardShell>
  );
}