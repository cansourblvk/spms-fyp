export function generateLetterPDF(request, profile) {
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