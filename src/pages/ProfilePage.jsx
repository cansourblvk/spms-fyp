'use client';
import React, { useState, useEffect, useRef } from "react";
import { supabase } from "../supabaseClient";

const styles = {
  page: {
    background: "#f0f2f5",
    minHeight: "100vh",
    padding: "28px 32px",
    fontFamily: "'Inter', sans-serif",
  },
  pageHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "24px",
  },
  pageHeaderBar: {
    width: "4px",
    height: "28px",
    background: "#1a2744",
    borderRadius: "2px",
  },
  pageHeaderTitle: {
    fontSize: "20px",
    fontWeight: 600,
    color: "#1a2744",
    margin: 0,
  },
  headerCard: {
    background: "#1a2744",
    borderRadius: "14px",
    padding: "22px 28px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "24px",
  },
  avatarWrap: { position: "relative", flexShrink: 0 },
  avatar: {
    width: "72px",
    height: "72px",
    borderRadius: "50%",
    background: "#2d3f6b",
    border: "3px solid rgba(255,255,255,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "26px",
    fontWeight: 600,
    color: "#c9a227",
    overflow: "hidden",
    cursor: "pointer",
  },
  avatarImg: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" },
  avatarEdit: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: "22px",
    height: "22px",
    background: "#c9a227",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    border: "2px solid #1a2744",
  },
  headerInfo: { flex: 1 },
  headerName: { fontSize: "17px", fontWeight: 600, color: "#fff", margin: "0 0 4px" },
  headerSub: { fontSize: "13px", color: "rgba(255,255,255,0.5)", margin: 0 },
  headerBadges: { display: "flex", gap: "8px", marginTop: "10px" },
  badgeGold: {
    fontSize: "11px", fontWeight: 500, padding: "3px 10px",
    borderRadius: "99px", background: "rgba(201,162,39,0.18)",
    color: "#c9a227", border: "1px solid rgba(201,162,39,0.35)",
  },
  badgeGreen: {
    fontSize: "11px", fontWeight: 500, padding: "3px 10px",
    borderRadius: "99px", background: "rgba(29,158,117,0.18)",
    color: "#1D9E75", border: "1px solid rgba(29,158,117,0.3)",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px 22px",
    marginBottom: "16px",
    border: "0.5px solid #dde2ec",
  },
  sectionLabel: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#1a2744",
    letterSpacing: ".07em",
    textTransform: "uppercase",
    marginBottom: "14px",
    paddingBottom: "8px",
    borderBottom: "1.5px solid #e2e6ee",
  },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" },
  grid3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" },
  field: { display: "flex", flexDirection: "column", gap: "5px" },
  fieldLabel: { fontSize: "12px", fontWeight: 500, color: "#6b7a9b", letterSpacing: ".02em" },
  input: {
    height: "38px",
    borderRadius: "8px",
    border: "1px solid #dde2ec",
    background: "#f7f9fc",
    padding: "0 12px",
    fontSize: "13.5px",
    color: "#1a2744",
    outline: "none",
    transition: "border .15s, background .15s",
    width: "100%",
  },
  inputDisabled: {
    background: "#f0f2f5",
    color: "#9aa3b8",
    borderColor: "#e2e6ee",
    cursor: "not-allowed",
  },
  select: {
    height: "38px",
    borderRadius: "8px",
    border: "1px solid #dde2ec",
    background: "#f7f9fc",
    padding: "0 32px 0 12px",
    fontSize: "13.5px",
    color: "#1a2744",
    outline: "none",
    appearance: "none",
    width: "100%",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7a9b' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 12px center",
  },
  gpaRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" },
  gpaCard: {
    background: "#f7f9fc",
    border: "1px solid #e2e6ee",
    borderRadius: "10px",
    padding: "14px 16px",
  },
  gpaVal: { fontSize: "22px", fontWeight: 600, color: "#1a2744", marginBottom: "2px" },
  gpaLbl: { fontSize: "12px", color: "#6b7a9b" },
  gpaBar: { height: "5px", borderRadius: "3px", background: "#e2e6ee", marginTop: "10px", overflow: "hidden" },
  gpaFill: { height: "100%", borderRadius: "3px", background: "#c9a227" },
  uploadZone: {
    border: "1.5px dashed #c9a227",
    borderRadius: "10px",
    background: "rgba(201,162,39,0.04)",
    padding: "18px",
    display: "flex",
    alignItems: "center",
    gap: "14px",
    cursor: "pointer",
    transition: "background .15s",
  },
  uploadIcon: {
    width: "38px", height: "38px", borderRadius: "8px",
    background: "rgba(201,162,39,0.12)", display: "flex",
    alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  uploadTextTitle: { fontSize: "13px", fontWeight: 500, color: "#1a2744", margin: 0 },
  uploadTextSub: { fontSize: "12px", color: "#9aa3b8" },
  footerRow: { display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" },
  btnOutline: {
    height: "38px", padding: "0 20px", borderRadius: "8px",
    fontSize: "13.5px", fontWeight: 500, cursor: "pointer",
    background: "#fff", border: "1px solid #dde2ec", color: "#6b7a9b",
  },
  btnSave: {
    height: "38px", padding: "0 24px", borderRadius: "8px",
    fontSize: "13.5px", fontWeight: 500, cursor: "pointer",
    background: "#c9a227", color: "#fff", border: "none",
  },
  errorText: { fontSize: "12px", color: "#c0392b", marginTop: "4px" },
  toast: {
    position: "fixed", bottom: "24px", right: "24px",
    padding: "12px 20px", borderRadius: "10px",
    fontSize: "13.5px", fontWeight: 500, zIndex: 9999,
    border: "none", pointerEvents: "none",
  },
  toastSuccess: { background: "#1a2744", color: "#fff" },
  toastError: { background: "#c0392b", color: "#fff" },
};

const INITIAL_FORM = {
  full_name: "", phone: "", passport_number: "",
  passport_expiry: "", programme: "", semester: "",
  academic_year: "2025/2026", avatar_url: "",
  current_gpa: "", cgpa: "",
};

function validate(form) {
  const errors = {};
  if (!form.full_name?.trim()) errors.full_name = "Full name is required.";
  if (form.phone && !/^[+\d\s\-()]{7,20}$/.test(form.phone))
    errors.phone = "Enter a valid phone number.";
  if (form.passport_expiry) {
    const expiry = new Date(form.passport_expiry);
    if (expiry < new Date()) errors.passport_expiry = "Passport has already expired.";
  }
  if (form.current_gpa !== "" && (isNaN(form.current_gpa) || +form.current_gpa < 0 || +form.current_gpa > 4))
    errors.current_gpa = "GPA must be between 0.00 and 4.00.";
  if (form.cgpa !== "" && (isNaN(form.cgpa) || +form.cgpa < 0 || +form.cgpa > 4))
    errors.cgpa = "CGPA must be between 0.00 and 4.00.";
  return errors;
}

export default function ProfilePage({ profile, onSaved }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);
  const [dirty, setDirty] = useState(false);
  const fileRef = useRef();

  useEffect(() => {
    if (profile) setForm(prev => ({ ...prev, ...profile }));
  }, [profile]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleChange = (k, v) => {
    setForm(prev => ({ ...prev, [k]: v }));
    setDirty(true);
    if (errors[k]) setErrors(prev => ({ ...prev, [k]: null }));
  };

  const handleDiscard = () => {
    if (profile) setForm({ ...INITIAL_FORM, ...profile });
    setErrors({});
    setDirty(false);
  };

  const handleAvatarUpload = async (file) => {
  if (!file) return;

  const maxSize = 2 * 1024 * 1024;
  if (file.size > maxSize) {
    showToast("Photo must be under 2 MB.", "error");
    return;
  }

  if (!["image/png", "image/jpeg"].includes(file.type)) {
    showToast("Only PNG or JPG allowed.", "error");
    return;
  }

  setUploading(true);

  const ext = file.name.split('.').pop();
  const fileName = `${profile.id}-${Date.now()}.${ext}`;

  const { data, error } = await supabase.storage
    .from("avatars")
    .upload(fileName, file);

  if (error) {
    console.error("UPLOAD ERROR:", error);
    showToast(error.message, "error");
    setUploading(false);
    return;
  }

  const url =
    supabase.storage.from("avatars")
      .getPublicUrl(data.path).data.publicUrl +
    `?t=${Date.now()}`;

  handleChange("avatar_url", url);

  setUploading(false);
  showToast("Photo uploaded successfully!");
};

  const handleSave = async () => {
    console.log("PROFILE ID:", profile?.id);
    console.log("FORM:", form);

  setLoading(true);
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    const { error } = await supabase.from("profiles").update(form).eq("id", profile.id);
    setLoading(false);
    if (error) { showToast("Failed to save profile.", "error"); return; }
    setDirty(false);
    showToast("Profile saved successfully!");
    onSaved?.();
  };

  const initials = form.full_name
    ? form.full_name.trim().split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
    : "U";

  const gpaPercent = (val) => Math.min(100, Math.max(0, ((+val || 0) / 4) * 100));

  return (
    <div style={styles.page}>
      {toast && (
        <div style={{ ...styles.toast, ...(toast.type === "error" ? styles.toastError : styles.toastSuccess) }}>
          {toast.msg}
        </div>
      )}

      

      {/* Header banner */}
      <div style={styles.headerCard}>
        <div style={styles.avatarWrap}>
          <div style={styles.avatar} onClick={() => fileRef.current?.click()}>
            {form.avatar_url
              ? <img src={form.avatar_url} alt="avatar" style={styles.avatarImg} />
              : initials}
          </div>
          <div style={styles.avatarEdit} onClick={() => fileRef.current?.click()}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#1a2744" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </div>
          <input ref={fileRef} type="file" accept="image/png,image/jpeg" style={{ display: "none" }}
            onChange={e => handleAvatarUpload(e.target.files[0])} />
        </div>
        <div style={styles.headerInfo}>
          <p style={styles.headerName}>{form.full_name || "Your Name"}</p>
          <p style={styles.headerSub}>Student · Academic Session {form.academic_year}</p>
          <div style={styles.headerBadges}>
            {form.programme && <span style={styles.badgeGold}>{form.programme.split("(")[0].trim()}</span>}
            {form.semester && <span style={styles.badgeGold}>{form.semester}</span>}
          </div>
        </div>
      </div>

      {/* Personal info */}
      <div style={styles.card}>
        <div style={styles.sectionLabel}>Personal information</div>
        <div style={{ ...styles.grid2, marginBottom: "14px" }}>
          <div style={styles.field}>
            <label style={styles.fieldLabel}>Full name</label>
            <input style={styles.input} placeholder="e.g. Ahmad bin Zulkifli"
              value={form.full_name || ""} onChange={e => handleChange("full_name", e.target.value)} />
            {errors.full_name && <span style={styles.errorText}>{errors.full_name}</span>}
          </div>
          <div style={styles.field}>
            <label style={styles.fieldLabel}>Phone number</label>
            <input style={styles.input} placeholder="+60 12-345 6789"
              value={form.phone || ""} onChange={e => handleChange("phone", e.target.value)} />
            {errors.phone && <span style={styles.errorText}>{errors.phone}</span>}
          </div>
        </div>
        <div style={styles.grid2}>
          <div style={styles.field}>
            <label style={styles.fieldLabel}>Passport number</label>
            <input style={styles.input} placeholder="A12345678"
              value={form.passport_number || ""} onChange={e => handleChange("passport_number", e.target.value)} />
          </div>
          <div style={styles.field}>
            <label style={styles.fieldLabel}>Passport expiry</label>
            <input style={styles.input} type="date"
              value={form.passport_expiry || ""} onChange={e => handleChange("passport_expiry", e.target.value)} />
            {errors.passport_expiry && <span style={styles.errorText}>{errors.passport_expiry}</span>}
          </div>
        </div>
      </div>

      {/* Academic details */}
      <div style={styles.card}>
        <div style={styles.sectionLabel}>Academic details</div>
        <div style={{ ...styles.grid3, marginBottom: "14px" }}>
          <div style={styles.field}>
            <label style={styles.fieldLabel}>Programme</label>
            <select style={styles.select} value={form.programme || ""}
              onChange={e => handleChange("programme", e.target.value)}>
              <option value="">Select programme</option>
              <option>Computer Science (Intelligent Computing)</option>
              <option>Software Engineering</option>
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.fieldLabel}>Semester</label>
            <select style={styles.select} value={form.semester || ""}
              onChange={e => handleChange("semester", e.target.value)}>
              <option value="">Select semester</option>
              <option>Sem 1</option>
              <option>Sem 2</option>
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.fieldLabel}>Academic year</label>
            <input style={{ ...styles.input, ...styles.inputDisabled }} value="2025/2026" disabled />
          </div>
        </div>

        <div style={styles.gpaRow}>
          <div style={styles.gpaCard}>
            <div style={styles.gpaVal}>{(+form.current_gpa || 0).toFixed(2)}</div>
            <div style={styles.gpaLbl}>Current GPA</div>
            <div style={styles.gpaBar}>
              <div style={{ ...styles.gpaFill, width: `${gpaPercent(form.current_gpa)}%` }} />
            </div>
            <input style={{ ...styles.input, marginTop: "10px" }} type="number" step="0.01"
              min="0" max="4" placeholder="0.00"
              value={form.current_gpa || ""} onChange={e => handleChange("current_gpa", e.target.value)} />
            {errors.current_gpa && <span style={styles.errorText}>{errors.current_gpa}</span>}
          </div>
          <div style={styles.gpaCard}>
            <div style={styles.gpaVal}>{(+form.cgpa || 0).toFixed(2)}</div>
            <div style={styles.gpaLbl}>CGPA</div>
            <div style={styles.gpaBar}>
              <div style={{ ...styles.gpaFill, width: `${gpaPercent(form.cgpa)}%` }} />
            </div>
            <input style={{ ...styles.input, marginTop: "10px" }} type="number" step="0.01"
              min="0" max="4" placeholder="0.00"
              value={form.cgpa || ""} onChange={e => handleChange("cgpa", e.target.value)} />
            {errors.cgpa && <span style={styles.errorText}>{errors.cgpa}</span>}
          </div>
        </div>
      </div>

      {/* Profile photo */}
      <div style={styles.card}>
        <div style={styles.sectionLabel}>Profile photo</div>
        <div style={styles.uploadZone} onClick={() => fileRef.current?.click()}>
          <div style={styles.uploadIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>
          <div>
            <p style={styles.uploadTextTitle}>{uploading ? "Uploading..." : "Upload a new photo"}</p>
            <span style={styles.uploadTextSub}>PNG or JPG, max 2 MB</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footerRow}>
        <button style={styles.btnOutline} onClick={handleDiscard} disabled={loading || !dirty}>
          Discard changes
        </button>
        <button style={styles.btnSave} onClick={handleSave} disabled={loading || uploading}>
          {loading ? "Saving..." : "Save profile"}
        </button>
      </div>
    </div>
  );
}