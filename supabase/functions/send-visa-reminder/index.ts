// supabase/functions/send-visa-reminder/index.ts
//
// Deploy with: supabase functions deploy send-visa-reminder
//
// Required environment variables (set in Supabase Dashboard > Settings > Edge Functions):
//   RESEND_API_KEY   — from https://resend.com (free tier: 100 emails/day)
//   FROM_EMAIL       — e.g. noreply@yourdomain.com (must be verified in Resend)
//
// ─────────────────────────────────────────────────────────────────────────────

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY")!;
const FROM_EMAIL     = Deno.env.get("FROM_EMAIL") ?? "noreply@spms.edu.my";
const FROM_NAME      = "SPMS Administration";

/* ── Email HTML template ── */
function buildEmailHTML(params: {
  studentName: string;
  daysLeft: number;
  passportExpiry: string;
  triggerType: string;
}) {
  const { studentName, daysLeft, passportExpiry, triggerType } = params;
  const urgencyColor = daysLeft <= 15 ? "#A32D2D" : "#854F0B";
  const urgencyBg    = daysLeft <= 15 ? "#FCEBEB" : "#FAEEDA";
  const urgencyLabel = daysLeft <= 15 ? "URGENT" : "REMINDER";
  const isAuto       = triggerType !== "manual";

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Visa Renewal Reminder</title>
</head>
<body style="margin:0;padding:0;background:#f4f6fb;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6fb;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 2px 16px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td style="background:#1a2744;padding:28px 36px;text-align:center;">
              <div style="font-size:22px;font-weight:700;color:#ffffff;letter-spacing:2px;">
                <span style="color:#c9a227;">SP</span>MS
              </div>
              <div style="font-size:12px;color:#a0aec0;margin-top:4px;">Smart Passport Management System</div>
            </td>
          </tr>

          <!-- Urgency banner -->
          <tr>
            <td style="padding:0 36px;padding-top:28px;">
              <div style="background:${urgencyBg};border-left:4px solid ${urgencyColor};border-radius:6px;padding:12px 16px;">
                <span style="font-size:12px;font-weight:700;color:${urgencyColor};text-transform:uppercase;letter-spacing:1px;">
                  ${urgencyLabel}: Visa Expiry in ${daysLeft} Day${daysLeft !== 1 ? "s" : ""}
                </span>
              </div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:24px 36px;">
              <p style="font-size:15px;color:#1a2744;margin:0 0 16px;">Dear <strong>${studentName}</strong>,</p>
              <p style="font-size:14px;color:#4a5568;line-height:1.7;margin:0 0 16px;">
                ${isAuto
                  ? `This is an automated reminder from SPMS. Our system has detected that your student visa / passport is expiring soon.`
                  : `The SPMS administration office has sent you this reminder regarding your student visa / passport expiry.`
                }
              </p>

              <!-- Expiry card -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#f7f9fc;border:1px solid #dde2ec;border-radius:10px;margin:20px 0;">
                <tr>
                  <td style="padding:18px 20px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="font-size:12px;color:#718096;text-transform:uppercase;letter-spacing:0.5px;">Expiry Date</td>
                        <td style="font-size:12px;color:#718096;text-transform:uppercase;letter-spacing:0.5px;text-align:right;">Days Remaining</td>
                      </tr>
                      <tr>
                        <td style="font-size:20px;font-weight:700;color:#1a2744;padding-top:6px;">${passportExpiry}</td>
                        <td style="font-size:20px;font-weight:700;color:${urgencyColor};padding-top:6px;text-align:right;">${daysLeft} days</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="font-size:14px;color:#4a5568;line-height:1.7;margin:0 0 16px;">
                Please take the following steps <strong>as soon as possible</strong>:
              </p>
              <ol style="font-size:14px;color:#4a5568;line-height:2;margin:0 0 20px;padding-left:20px;">
                <li>Contact the International Student Office or your relevant immigration authority.</li>
                <li>Prepare all required documents for visa renewal (passport, enrolment letter, financial proof).</li>
                <li>Log in to SPMS to request an <strong>Attendance Letter</strong> or <strong>Supporting Letter</strong> if needed.</li>
                <li>Submit your renewal application before the expiry date to avoid penalties.</li>
              </ol>

              <p style="font-size:14px;color:#4a5568;line-height:1.7;margin:0 0 4px;">
                If you have already renewed your visa or passport, please update your profile in SPMS so this reminder is deactivated.
              </p>
            </td>
          </tr>

          <!-- CTA button -->
          <tr>
            <td style="padding:0 36px 28px;text-align:center;">
              <a href="https://spms.edu.my/dashboard" style="display:inline-block;background:#1a2744;color:#ffffff;font-size:13px;font-weight:600;padding:12px 28px;border-radius:8px;text-decoration:none;letter-spacing:0.3px;">
                Log in to SPMS →
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="border-top:1px solid #edf2f7;padding:18px 36px;text-align:center;">
              <p style="font-size:11px;color:#a0aec0;margin:0;">
                This is an ${isAuto ? "automated" : "admin-initiated"} notification from SPMS.<br/>
                Please do not reply to this email. Contact <a href="mailto:admin@spms.edu.my" style="color:#1a2744;">admin@spms.edu.my</a> for assistance.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/* ── Edge Function handler ── */
serve(async (req: Request) => {
  // CORS headers for browser calls
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  };

  if (req.method === "OPTIONS") {
    return new Response("ok", { headers });
  }

  try {
    const body = await req.json();
    const {
      studentName,
      studentEmail,
      passportExpiry,
      daysLeft,
      triggerType = "manual",
    } = body;

    if (!studentEmail) {
      return new Response(
        JSON.stringify({ error: "studentEmail is required" }),
        { status: 400, headers }
      );
    }

    const subject = triggerType === "15days"
      ? `⚠️ URGENT: Your visa expires in ${daysLeft} days — Action Required`
      : `Reminder: Your visa expires in ${daysLeft} days`;

    // Send via Resend
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:    `${FROM_NAME} <${FROM_EMAIL}>`,
        to:      [studentEmail],
        subject,
        html:    buildEmailHTML({ studentName, daysLeft, passportExpiry, triggerType }),
      }),
    });

    if (!resendRes.ok) {
      const err = await resendRes.json();
      console.error("Resend error:", err);
      return new Response(JSON.stringify({ error: err }), { status: 500, headers });
    }

    const result = await resendRes.json();
    console.log(`Email sent [${triggerType}] → ${studentEmail} | id: ${result.id}`);

    return new Response(
      JSON.stringify({ success: true, emailId: result.id }),
      { status: 200, headers }
    );

  } catch (err) {
    console.error("Edge function error:", err);
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers }
    );
  }
});