'use client';

import React, { useState, useEffect, useRef } from "react";
import { supabase } from "../supabaseClient";
import { C, FONT_DISPLAY } from "../theme";

/* ─────────────────────────────────────────
   COURSE CATALOG
───────────────────────────────────────── */
const COURSE_CATALOG = [
  { code: "CPT111W", name: "Principles of Programming",                              units: 3,  category: "Core Programming" },
  { code: "CPT112W", name: "Discrete Structures",                                    units: 4,  category: "Core Programming" },
  { code: "CPT113W", name: "Programming Methodology and Data Structures",            units: 3,  category: "Core Programming" },
  { code: "CPT212W", name: "Design and Analysis of Algorithms",                      units: 4,  category: "Core Programming" },
  { code: "CPT316W", name: "Programming Language Implementation and Paradigms",      units: 3,  category: "Core Programming" },
  { code: "CPT411W", name: "Automata Theory and Formal Languages",                   units: 3,  category: "Core Programming" },
  { code: "CSE241W", name: "Foundations of Software Engineering",                    units: 4,  category: "Software Engineering" },
  { code: "CSE242W", name: "Software Requirement Analysis and Modelling",            units: 3,  category: "Software Engineering" },
  { code: "CSE341W", name: "Software Architecture and Design",                       units: 3,  category: "Software Engineering" },
  { code: "CSE342W", name: "Dependable Software System Engineering",                 units: 3,  category: "Software Engineering" },
  { code: "CSE441W", name: "Software Process and Quality Assurance",                 units: 3,  category: "Software Engineering" },
  { code: "CSE442W", name: "Software Testing",                                       units: 3,  category: "Software Engineering" },
  { code: "CSE443W", name: "Real-time Software Engineering",                         units: 3,  category: "Software Engineering" },
  { code: "CMT221W", name: "Database Organisations and Design",                      units: 4,  category: "Database & Systems" },
  { code: "CMT321W", name: "Management and Engineering of Databases",                units: 3,  category: "Database & Systems" },
  { code: "CMT322W", name: "Web Engineering and Technologies",                       units: 3,  category: "Database & Systems" },
  { code: "CMT323W", name: "Information Systems Theory and Management",              units: 3,  category: "Database & Systems" },
  { code: "CMT425W", name: "Enterprise Architecture and Systems",                    units: 3,  category: "Database & Systems" },
  { code: "CMT426W", name: "Business Intelligence and Analytics",                    units: 3,  category: "Database & Systems" },
  { code: "CST131W", name: "Computer Organisations",                                 units: 4,  category: "System & Network" },
  { code: "CST232W", name: "Operating Systems",                                      units: 3,  category: "System & Network" },
  { code: "CST235W", name: "Computer Networks and Information Security",             units: 4,  category: "System & Network" },
  { code: "CST435W", name: "Parallel and Cloud Computing",                           units: 3,  category: "System & Network" },
  { code: "CPC151W", name: "Fundamentals of Logic and Artificial Intelligence",      units: 4,  category: "AI & Data" },
  { code: "CPC152W", name: "Foundations and Programming for Data Analytics",         units: 4,  category: "AI & Data" },
  { code: "CPC251W", name: "Machine Learning and Computational Intelligence",        units: 3,  category: "AI & Data" },
  { code: "CPC351W", name: "Principles of Data Analytics",                           units: 3,  category: "AI & Data" },
  { code: "CPC353W", name: "Natural Language Processing",                            units: 3,  category: "AI & Data" },
  { code: "CPC354W", name: "Computer Graphics and Visualisation",                    units: 3,  category: "AI & Data" },
  { code: "CPC451W", name: "Big Data Technologies and Management",                   units: 3,  category: "AI & Data" },
  { code: "CPC452W", name: "Animation and Virtual Reality",                          units: 3,  category: "AI & Data" },
  { code: "CPC357W", name: "IoT Architecture and Smart Applications",                units: 3,  category: "AI & Data" },
  { code: "CAT201W", name: "Integrated Software Development Workshop",               units: 2,  category: "Project & Industry" },
  { code: "CAT302W", name: "Industrial Training",                                    units: 12, category: "Project & Industry" },
  { code: "CAT304W", name: "Group Innovation Project and Sustainability Study",      units: 3,  category: "Project & Industry" },
  { code: "CAT402W", name: "Professional & Technopreneurship Development",           units: 2,  category: "Project & Industry" },
  { code: "CAT404W", name: "Software Engineering Final Year Project",                units: 4,  category: "Project & Industry" },
  { code: "CAT405W", name: "Final Year Project (variant)",                           units: 4,  category: "Project & Industry" },
  { code: "AKW103W", name: "Introduction to Management",                             units: 4,  category: "General" },
  { code: "AKW104W", name: "Accounting and Finance",                                 units: 4,  category: "General" },
  { code: "AKP202W", name: "Organizational Behavior",                                units: 4,  category: "General" },
  { code: "SEA205E", name: "Malaysian Studies",                                      units: 4,  category: "General" },
  { code: "WSK102",  name: "Volunteerism",                                           units: 2,  category: "General" },
  { code: "WSU101",  name: "Sustainability Issues",                                  units: 2,  category: "General" },
  { code: "HFF225W", name: "Philosophy and Current Issues",                          units: 2,  category: "General" },
  { code: "LHP412",  name: "Spoken English",                                         units: 2,  category: "General" },
  { code: "LSP101",  name: "English I",                                              units: 2,  category: "General" },
  { code: "LSP201",  name: "English II",                                             units: 2,  category: "General" },
  { code: "LSP301",  name: "English III",                                            units: 2,  category: "General" },
  { code: "LKM100W", name: "Bahasa Melayu",                                          units: 2,  category: "General" },
];

const CAT_STYLE = {
  "Core Programming":     { color: "#1a2744", bg: "#edf0f7" },
  "Software Engineering": { color: "#0a5c47", bg: "#e6f4ef" },
  "Database & Systems":   { color: "#4a3580", bg: "#ede8f7" },
  "System & Network":     { color: "#6b3c08", bg: "#fdf0e0" },
  "AI & Data":            { color: "#8b1f1f", bg: "#fdeaea" },
  "Project & Industry":   { color: "#0d5560", bg: "#e0f2f4" },
  "General":              { color: "#3a3a3a", bg: "#f2f2f2" },
};

/* ─────────────────────────────────────────
   KNN ENGINE
───────────────────────────────────────── */
function knnRecommend({ allStudyPlans, currentCourses, currentGpa, k = 3 }) {
  if (!allStudyPlans?.length) return [];
  const allCodes = COURSE_CATALOG.map(c => c.code);
  const buildVec = (courses, gpa) => {
    const v = allCodes.map(code => courses.includes(code) ? 1 : 0);
    v.push(parseFloat(gpa) / 4.0);
    return v;
  };
  const cos = (a, b) => {
    const dot = a.reduce((s, v, i) => s + v * b[i], 0);
    const ma = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
    const mb = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
    return ma && mb ? dot / (ma * mb) : 0;
  };
  const tv = buildVec(currentCourses, currentGpa);
  const scored = allStudyPlans
    .map(p => ({ p, sim: cos(tv, buildVec((p.courses || []).map(c => c.code), p.gpa || 0)) }))
    .filter(s => s.sim > 0)
    .sort((a, b) => b.sim - a.sim)
    .slice(0, k);
  const taken = new Set(currentCourses);
  const freq = {};
  scored.forEach(({ p }) => (p.courses || []).forEach(c => {
    if (!taken.has(c.code)) freq[c.code] = (freq[c.code] || 0) + 1;
  }));
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([code, count]) => ({
      ...COURSE_CATALOG.find(c => c.code === code),
      recommendedBy: count,
      outOf: scored.length,
    }))
    .filter(Boolean);
}

/* ─────────────────────────────────────────
   SECTION CARD
───────────────────────────────────────── */
function Section({ label, letter, subtitle, badge, children }) {
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #dde2ed",
      borderRadius: 10,
      marginBottom: 16,
      overflow: "hidden",
    }}>
      {/* Section header bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "13px 22px",
        borderBottom: "1px solid #e8ebf2",
        background: "#fafbfd",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 22, height: 22, borderRadius: 4,
            background: "#1a2744",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 10, fontWeight: 800, color: "#fff", letterSpacing: 0,
            flexShrink: 0,
          }}>
            {letter}
          </div>
          <div>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#1a2744" }}>{label}</span>
            {subtitle && (
              <span style={{ fontSize: 11, color: "#8a93a8", marginLeft: 8 }}>{subtitle}</span>
            )}
          </div>
        </div>
        {badge}
      </div>
      <div style={{ padding: "18px 22px" }}>
        {children}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   TABLE HEADER
───────────────────────────────────────── */
function TableHead({ cols }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: cols.map(c => c.width).join(" "),
      padding: "7px 14px",
      background: "#f5f7fb",
      borderRadius: "6px 6px 0 0",
      border: "1px solid #e2e6f0",
      borderBottom: "none",
    }}>
      {cols.map((col, i) => (
        <div key={i} style={{
          fontSize: 10, fontWeight: 700, color: "#8a93a8",
          textTransform: "uppercase", letterSpacing: "0.6px",
          textAlign: col.align || "left",
        }}>
          {col.label}
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   SEARCHABLE DROPDOWN
───────────────────────────────────────── */
function CourseDropdown({ onSelect, selectedCodes }) {
  const [query, setQuery] = useState("");
  const [open, setOpen]   = useState(false);
  const ref = useRef(null);

  const filtered = COURSE_CATALOG.filter(c =>
    !selectedCodes.includes(c.code) &&
    (c.name.toLowerCase().includes(query.toLowerCase()) ||
     c.code.toLowerCase().includes(query.toLowerCase()) ||
     c.category.toLowerCase().includes(query.toLowerCase()))
  );

  useEffect(() => {
    const fn = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        border: `1.5px solid ${open ? "#1a2744" : "#d4d9e6"}`,
        borderRadius: 7, background: "#fff",
        padding: "9px 14px", cursor: "text",
        boxShadow: open ? "0 0 0 3px rgba(26,39,68,0.07)" : "none",
        transition: "all 0.15s",
      }} onClick={() => setOpen(true)}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#8a93a8" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search by course code or name to add..."
          style={{
            border: "none", outline: "none", flex: 1,
            fontSize: 12.5, color: "#1a2744", background: "transparent",
            fontFamily: "inherit",
          }}
        />
        {query && (
          <button onClick={() => { setQuery(""); }} style={{
            background: "none", border: "none", cursor: "pointer",
            color: "#8a93a8", fontSize: 15, padding: 0, lineHeight: 1,
          }}>×</button>
        )}
      </div>

      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
          background: "#fff", border: "1px solid #d4d9e6",
          borderRadius: 8, zIndex: 999,
          maxHeight: 320, overflowY: "auto",
          boxShadow: "0 8px 32px rgba(26,39,68,0.13)",
        }}>
          {filtered.length === 0 ? (
            <div style={{ padding: "18px", textAlign: "center", fontSize: 12, color: "#8a93a8" }}>
              {query ? `No results for "${query}"` : "Type a course code or name to search"}
            </div>
          ) : (
            Object.keys(CAT_STYLE).map(cat => {
              const items = filtered.filter(c => c.category === cat);
              if (!items.length) return null;
              const cs = CAT_STYLE[cat];
              return (
                <div key={cat}>
                  <div style={{
                    padding: "5px 14px 4px",
                    fontSize: 10, fontWeight: 700, textTransform: "uppercase",
                    letterSpacing: "0.7px", color: "#8a93a8",
                    background: "#f8f9fc",
                    borderBottom: "1px solid #edf0f7",
                    borderTop: "1px solid #edf0f7",
                  }}>
                    {cat}
                  </div>
                  {items.map(course => (
                    <div key={course.code}
                      onClick={() => { onSelect(course); setQuery(""); setOpen(false); }}
                      style={{
                        padding: "9px 14px", cursor: "pointer",
                        display: "flex", alignItems: "center",
                        justifyContent: "space-between",
                        borderBottom: "1px solid #f5f6fa",
                        transition: "background 0.1s",
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "#f5f7fc"}
                      onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{
                          fontSize: 10, fontWeight: 700,
                          color: cs.color, background: cs.bg,
                          borderRadius: 4, padding: "2px 7px",
                          fontFamily: "monospace", letterSpacing: "0.3px",
                          whiteSpace: "nowrap",
                        }}>
                          {course.code}
                        </span>
                        <span style={{ fontSize: 12.5, color: "#2d3a52" }}>{course.name}</span>
                      </div>
                      <span style={{ fontSize: 11, color: "#8a93a8", marginLeft: 12, whiteSpace: "nowrap" }}>
                        {course.units} cr
                      </span>
                    </div>
                  ))}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────── */
export default function StudyPlanPage({ profile }) {
  const [yearOfStudy,     setYearOfStudy]     = useState(profile?.year_of_study?.toString() || "");
  const [semester,        setSemester]        = useState(profile?.semester?.toString() || "");
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [allPlans,        setAllPlans]        = useState([]);
  const [saving,          setSaving]          = useState(false);
  const [saved,           setSaved]           = useState(false);
  const [loading,         setLoading]         = useState(true);
  const [existingPlan,    setExistingPlan]    = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data: ud } = await supabase.auth.getUser();
        const uid = ud?.user?.id;
        const { data: myPlan } = await supabase
          .from("study_plans").select("*").eq("user_id", uid).maybeSingle();
        if (myPlan) {
          setExistingPlan(myPlan);
          setSelectedCourses(myPlan.courses || []);
          setYearOfStudy(myPlan.year_of_study?.toString() || "");
          setSemester(myPlan.semester?.toString() || "");
        }
        const { data: others } = await supabase
          .from("study_plans").select("user_id, courses, gpa, year_of_study, semester")
          .neq("user_id", uid);
        setAllPlans(others || []);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  useEffect(() => {
    if (!selectedCourses.length) { setRecommendations([]); return; }
    setRecommendations(knnRecommend({
      allStudyPlans: allPlans,
      currentCourses: selectedCourses.map(c => c.code),
      currentGpa: parseFloat(profile?.current_gpa) || 2.5,
      k: 3,
    }));
  }, [selectedCourses, allPlans, profile]);

  const addCourse      = c => { setSelectedCourses(p => [...p, c]); setSaved(false); };
  const removeCourse   = code => { setSelectedCourses(p => p.filter(c => c.code !== code)); setSaved(false); };
  const addRecommended = c => { if (!selectedCourses.find(x => x.code === c.code)) addCourse(c); };
  const totalUnits     = selectedCourses.reduce((s, c) => s + (c.units || 0), 0);
  const canSave        = yearOfStudy && semester && selectedCourses.length > 0;

  const savePlan = async () => {
    setSaving(true);
    try {
      const { data: ud } = await supabase.auth.getUser();
      const uid = ud?.user?.id;
      const payload = {
        user_id: uid, courses: selectedCourses,
        year_of_study: parseInt(yearOfStudy) || null,
        semester: parseInt(semester) || null,
        gpa: parseFloat(profile?.current_gpa) || null,
        updated_at: new Date().toISOString(),
      };
      if (existingPlan) {
        await supabase.from("study_plans").update(payload).eq("user_id", uid);
      } else {
        await supabase.from("study_plans").insert({ ...payload, created_at: new Date().toISOString() });
        setExistingPlan(payload);
      }
      setSaved(true);
    } catch (err) { alert("Failed to save: " + err.message); }
    finally { setSaving(false); }
  };

  if (loading) return (
    <div style={{ padding: "48px 0", textAlign: "center", color: "#8a93a8", fontSize: 13 }}>
      Loading study plan...
    </div>
  );

  const ENROL_COLS = [
    { label: "Course Code", width: "120px" },
    { label: "Course Name", width: "1fr" },
    { label: "Category",    width: "90px" },
    { label: "Credits",     width: "64px",  align: "center" },
    { label: "",            width: "36px",  align: "center" },
  ];

  const REC_COLS = [
    { label: "Course Code", width: "120px" },
    { label: "Course Name", width: "1fr" },
    { label: "Category",    width: "90px" },
    { label: "Credits",     width: "64px",  align: "center" },
    { label: "Action",      width: "80px",  align: "center" },
  ];

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", paddingBottom: 40 }}>

      {/* ── Page heading ── */}
      <div style={{
        display: "flex", alignItems: "flex-start",
        justifyContent: "space-between",
        paddingBottom: 16, marginBottom: 20,
        borderBottom: "2px solid #1a2744",
      }}>
        <div>
          <h2 style={{
            fontFamily: FONT_DISPLAY, fontSize: 19, color: "#1a2744",
            margin: 0, fontWeight: 700, letterSpacing: "0.2px",
          }}>
            Semester Study Plan
          </h2>
          <p style={{ fontSize: 11.5, color: "#8a93a8", margin: "5px 0 0", letterSpacing: "0.1px" }}>
            Academic Year 2025/2026 &nbsp;·&nbsp; {profile?.programme || "Computer Science (Intelligent Computing)"}
            &nbsp;·&nbsp; Student ID: {profile?.student_id || "—"}
          </p>
        </div>
        {existingPlan && (
          <div style={{
            fontSize: 11, fontWeight: 700,
            color: "#0a5c47", background: "#e6f4ef",
            border: "1px solid #b3ddd0",
            borderRadius: 5, padding: "5px 11px",
            whiteSpace: "nowrap",
          }}>
            ✓ Plan Saved
          </div>
        )}
      </div>

      {/* ── A. Academic Context ── */}
      <Section letter="A" label="Academic Context" subtitle="Select your current year of study and semester">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#8a93a8", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 9 }}>
              Year of Study
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {[1,2,3,4,5].map(y => (
                <button key={y} onClick={() => { setYearOfStudy(y.toString()); setSaved(false); }} style={{
                  flex: 1, padding: "8px 0", borderRadius: 6, cursor: "pointer",
                  fontSize: 12.5, fontWeight: 600,
                  border: yearOfStudy === y.toString() ? "1.5px solid #1a2744" : "1.5px solid #dde2ed",
                  background: yearOfStudy === y.toString() ? "#1a2744" : "#fff",
                  color: yearOfStudy === y.toString() ? "#fff" : "#8a93a8",
                  transition: "all 0.15s",
                }}>
                  Year {y}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#8a93a8", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 9 }}>
              Semester
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {[1,2].map(s => (
                <button key={s} onClick={() => { setSemester(s.toString()); setSaved(false); }} style={{
                  flex: 1, padding: "8px 0", borderRadius: 6, cursor: "pointer",
                  fontSize: 12.5, fontWeight: 600,
                  border: semester === s.toString() ? "1.5px solid #1a2744" : "1.5px solid #dde2ed",
                  background: semester === s.toString() ? "#1a2744" : "#fff",
                  color: semester === s.toString() ? "#fff" : "#8a93a8",
                  transition: "all 0.15s",
                }}>
                  Sem {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── B. Course Enrolment ── */}
      <Section
        letter="B"
        label="Course Enrolment"
        subtitle="Add courses you are enrolled in this semester"
        badge={
          <div style={{
            fontSize: 11, fontWeight: 700,
            color: totalUnits > 20 ? "#8b1f1f" : totalUnits > 0 ? "#0a5c47" : "#8a93a8",
            background: totalUnits > 20 ? "#fdeaea" : totalUnits > 0 ? "#e6f4ef" : "#f5f6fa",
            border: `1px solid ${totalUnits > 20 ? "#f5c0c0" : totalUnits > 0 ? "#b3ddd0" : "#dde2ed"}`,
            borderRadius: 5, padding: "4px 10px",
            whiteSpace: "nowrap",
          }}>
            {totalUnits > 0 ? `${totalUnits} credit hours` : "0 credits"}
            {totalUnits > 20 ? " — Heavy Load ⚠" : ""}
          </div>
        }
      >
        <CourseDropdown onSelect={addCourse} selectedCodes={selectedCourses.map(c => c.code)} />

        <div style={{ marginTop: 16 }}>
          {selectedCourses.length > 0 ? (
            <>
              <TableHead cols={ENROL_COLS} />
              <div style={{ border: "1px solid #e2e6f0", borderRadius: "0 0 7px 7px", overflow: "hidden" }}>
                {selectedCourses.map((course, idx) => {
                  const cs = CAT_STYLE[course.category] || CAT_STYLE["General"];
                  return (
                    <div key={course.code} style={{
                      display: "grid",
                      gridTemplateColumns: ENROL_COLS.map(c => c.width).join(" "),
                      padding: "10px 14px", alignItems: "center",
                      background: idx % 2 === 0 ? "#fff" : "#fafbfd",
                      borderBottom: idx < selectedCourses.length - 1 ? "1px solid #f0f2f7" : "none",
                    }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: cs.color, fontFamily: "monospace" }}>
                        {course.code}
                      </div>
                      <div style={{ fontSize: 12.5, color: "#2d3a52", paddingRight: 10 }}>
                        {course.name}
                      </div>
                      <div>
                        <span style={{ fontSize: 10, fontWeight: 600, color: cs.color, background: cs.bg, borderRadius: 4, padding: "2px 6px" }}>
                          {course.category.split(" ")[0]}
                        </span>
                      </div>
                      <div style={{ textAlign: "center", fontSize: 13, fontWeight: 700, color: "#1a2744" }}>
                        {course.units}
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <button onClick={() => removeCourse(course.code)} style={{
                          background: "none", border: "1px solid #dde2ed",
                          borderRadius: 4, cursor: "pointer", color: "#a0a8b8",
                          fontSize: 14, lineHeight: 1,
                          width: 24, height: 24,
                          display: "inline-flex", alignItems: "center", justifyContent: "center",
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#fdeaea"; e.currentTarget.style.color = "#c0392b"; e.currentTarget.style.borderColor = "#f5c0c0"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#a0a8b8"; e.currentTarget.style.borderColor = "#dde2ed"; }}>
                          ×
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", padding: "8px 2px 0", fontSize: 11.5, color: "#8a93a8" }}>
                <strong style={{ color: "#1a2744" }}>{selectedCourses.length}</strong>&nbsp;course{selectedCourses.length !== 1 ? "s" : ""}
                &nbsp;·&nbsp;
                <strong style={{ color: "#1a2744" }}>{totalUnits}</strong>&nbsp;total credit hours
              </div>
            </>
          ) : (
            <div style={{
              padding: "30px 0", border: "1.5px dashed #d4d9e6",
              borderRadius: 7, textAlign: "center",
              fontSize: 12.5, color: "#a0a8b8",
            }}>
              No courses added. Use the search field above to enrol in courses.
            </div>
          )}
        </div>
      </Section>

      {/* ── C. AI Recommendations ── */}
      <Section
        letter="C"
        label="AI-Generated Course Recommendations"
        subtitle="Based on academically similar students "
        
      >
        {recommendations.length === 0 ? (
          <div style={{
            padding: "22px", background: "#fafbfd",
            border: "1px solid #e8ebf2", borderRadius: 7,
            fontSize: 12.5, color: "#8a93a8", textAlign: "center", lineHeight: 1.6,
          }}>
            {selectedCourses.length === 0
              ? "Add your enrolled courses in Section B to receive AI-powered recommendations."
              : allPlans.length === 0
              ? "Insufficient peer data to generate recommendations. Save your plan to contribute to the dataset."
              : "No additional recommendations based on your current course selection."}
          </div>
        ) : (
          <>
            <TableHead cols={REC_COLS} />
            <div style={{ border: "1px solid #e2e6f0", borderRadius: "0 0 7px 7px", overflow: "hidden" }}>
              {recommendations.map((course, idx) => {
                const cs = CAT_STYLE[course.category] || CAT_STYLE["General"];
                return (
                  <div key={course.code} style={{
                    display: "grid",
                    gridTemplateColumns: REC_COLS.map(c => c.width).join(" "),
                    padding: "10px 14px", alignItems: "center",
                    background: idx % 2 === 0 ? "#fff" : "#fafbfd",
                    borderBottom: idx < recommendations.length - 1 ? "1px solid #f0f2f7" : "none",
                  }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: cs.color, fontFamily: "monospace" }}>
                      {course.code}
                    </div>
                    <div style={{ fontSize: 12.5, color: "#2d3a52", paddingRight: 10 }}>
                      {course.name}
                      <span style={{ fontSize: 10.5, color: "#a0a8b8", marginLeft: 6 }}>
                        ({course.recommendedBy}/{course.outOf} peers)
                      </span>
                    </div>
                    <div>
                      <span style={{ fontSize: 10, fontWeight: 600, color: cs.color, background: cs.bg, borderRadius: 4, padding: "2px 6px" }}>
                        {course.category.split(" ")[0]}
                      </span>
                    </div>
                    <div style={{ textAlign: "center", fontSize: 13, fontWeight: 700, color: "#1a2744" }}>
                      {course.units}
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <button onClick={() => addRecommended(course)} style={{
                        padding: "5px 10px", borderRadius: 5,
                        border: "1.5px solid #1a2744",
                        background: "#fff", color: "#1a2744",
                        fontSize: 11, fontWeight: 700, cursor: "pointer",
                        transition: "all 0.15s",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = "#1a2744"; e.currentTarget.style.color = "#fff"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#1a2744"; }}>
                        + Enrol
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: 11, color: "#a0a8b8", marginTop: 8, textAlign: "right" }}>
              Recommendations generated from {allPlans.length} student record{allPlans.length !== 1 ? "s" : ""} in the system.
            </div>
          </>
        )}
      </Section>

      {/* ── D. Summary & Save ── */}
      <Section letter="D" label="Plan Summary & Submission" subtitle="Review your plan before saving">

        {/* Summary row */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr",
          border: "1px solid #e2e6f0", borderRadius: 7, overflow: "hidden",
          marginBottom: 16,
        }}>
          {[
            { label: "Year of Study",  value: yearOfStudy ? `Year ${yearOfStudy}` : "—" },
            { label: "Semester",       value: semester    ? `Semester ${semester}` : "—" },
            { label: "Total Courses",  value: `${selectedCourses.length}` },
            { label: "Credit Hours",   value: `${totalUnits}` },
          ].map((item, i) => (
            <div key={i} style={{
              padding: "13px 16px",
              borderRight: i < 3 ? "1px solid #e2e6f0" : "none",
              background: i % 2 === 0 ? "#fff" : "#fafbfd",
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#8a93a8", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 5 }}>
                {item.label}
              </div>
              <div style={{
                fontSize: 18, fontWeight: 800, fontFamily: FONT_DISPLAY,
                color: item.value === "—" ? "#c8cdd8" : "#1a2744",
              }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Warning if incomplete */}
        {!canSave && (
          <div style={{
            padding: "10px 14px", marginBottom: 12,
            background: "#fdf8e8", border: "1px solid #e6d48a",
            borderRadius: 6, fontSize: 12, color: "#6b5c08",
          }}>
            Please complete Sections A and B before saving — year of study, semester, and at least one enrolled course are required.
          </div>
        )}

        {/* Save */}
        <button
          onClick={savePlan}
          disabled={saving || !canSave}
          style={{
            width: "100%", padding: "12px",
            borderRadius: 7, border: "none",
            background: saved ? "#0a5c47" : !canSave ? "#c8cdd8" : "#1a2744",
            color: "#fff", fontSize: 13, fontWeight: 700,
            cursor: (saving || !canSave) ? "not-allowed" : "pointer",
            letterSpacing: "0.3px", transition: "background 0.2s",
          }}
        >
          {saving ? "Saving..." : saved ? "✓  Study Plan Saved Successfully" : "Save Study Plan"}
        </button>
      </Section>

    </div>
  );
}