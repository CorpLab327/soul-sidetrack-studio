// @deno-types="https://deno.land/std@0.168.0/http/server.ts"
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const rawEmail = typeof body?.email === "string" ? body.email.trim() : "";
    const typeCode = typeof body?.type_code === "string" ? body.type_code.trim().toUpperCase() : "";
    const language = body?.language === "zh" ? "zh" : "en";
    const typeName = typeof body?.type_name === "string" ? body.type_name.slice(0, 100) : "";
    const buddyCode = typeof body?.buddy_code === "string" ? body.buddy_code.slice(0, 4).toUpperCase() : "";
    const buddyName = typeof body?.buddy_name === "string" ? body.buddy_name.slice(0, 100) : "";
    const pdfBase64 = typeof body?.pdf_base64 === "string" ? body.pdf_base64 : "";

    if (!rawEmail || rawEmail.length > 255 || !emailRegex.test(rawEmail)) {
      return new Response(JSON.stringify({ error: "Invalid email" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!/^[EISNTFJP]{4}$/.test(typeCode)) {
      return new Response(JSON.stringify({ error: "Invalid result type" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    // PDF attachment cap (~6MB base64)
    if (pdfBase64 && pdfBase64.length > 6 * 1024 * 1024) {
      return new Response(JSON.stringify({ error: "Attachment too large" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const email = rawEmail.toLowerCase();

    // Anti-abuse: only send if this address has a recent quiz_results record.
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const admin = createClient(SUPABASE_URL, SERVICE_KEY);

    const sinceIso = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    const { data: recent, error: lookupErr } = await admin
      .from("quiz_results")
      .select("id, created_at")
      .eq("email", email)
      .gte("created_at", sinceIso)
      .limit(1);

    if (lookupErr) {
      console.error("Lookup error:", lookupErr);
      return new Response(JSON.stringify({ error: "Unable to verify submission" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!recent || recent.length === 0) {
      return new Response(JSON.stringify({ error: "No recent quiz submission found for this email" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY not configured");
      return new Response(JSON.stringify({ error: "Email service not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const safeTypeName = escapeHtml(typeName);
    const safeBuddyName = escapeHtml(buddyName);

    const subject =
      language === "zh"
        ? `你係「${typeName}」— 你嘅 GooFly 旅遊人格報告`
        : `You're "${typeName}" — your GooFly travel personality report`;

    const html =
      language === "zh"
        ? `
        <div style="font-family: 'Fredoka', 'Quicksand', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #fff;">
          <div style="background: #89dfed; padding: 20px 24px; border-radius: 16px 16px 0 0;">
            <h1 style="color: #1a1a1a; font-size: 22px; margin: 0;">你嘅 GooFly 旅遊人格報告 🧭</h1>
          </div>
          <div style="padding: 28px 24px;">
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.7;">你好呀，Sidetracker！👋</p>
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.7;">
              你嘅旅遊人格係 <strong style="color: #ff751f;">${typeCode} · ${safeTypeName}</strong>。
              你最夾嘅旅伴係 <strong style="color: #ff751f;">${buddyCode} · ${safeBuddyName}</strong>——詳細分析喺附件嘅報告入面。
            </p>
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.7;">
              想搵到更多啱你 vibe 嘅隱藏角落？加入 GooFly 候補名單，Summer 2026 一齊出發。
            </p>
            <div style="text-align: center; margin: 28px 0;">
              <a href="https://www.goofly.io" style="display: inline-block; background: #ff751f; color: #fff; font-weight: bold; font-size: 16px; padding: 14px 36px; border-radius: 999px; text-decoration: none;">加入候補名單 🚀</a>
            </div>
            <p style="color: #89dfed; font-size: 14px; text-align: center;">— The GooFly Crew 🧡</p>
          </div>
        </div>`
        : `
        <div style="font-family: 'Fredoka', 'Quicksand', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #fff;">
          <div style="background: #89dfed; padding: 20px 24px; border-radius: 16px 16px 0 0;">
            <h1 style="color: #1a1a1a; font-size: 22px; margin: 0;">Your GooFly Travel Personality Report 🧭</h1>
          </div>
          <div style="padding: 28px 24px;">
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.7;">Hey there, Sidetracker! 👋</p>
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.7;">
              Your travel personality is <strong style="color: #ff751f;">${typeCode} · ${safeTypeName}</strong>.
              Your ideal travel buddy is <strong style="color: #ff751f;">${buddyCode} · ${safeBuddyName}</strong> — the full breakdown is in the attached report.
            </p>
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.7;">
              Want more hidden spots that match your vibe? Join the GooFly waitlist and let's get sidetracked in Summer 2026.
            </p>
            <div style="text-align: center; margin: 28px 0;">
              <a href="https://www.goofly.io" style="display: inline-block; background: #ff751f; color: #fff; font-weight: bold; font-size: 16px; padding: 14px 36px; border-radius: 999px; text-decoration: none;">Join the Waitlist 🚀</a>
            </div>
            <p style="color: #89dfed; font-size: 14px; text-align: center;">— The GooFly Crew 🧡</p>
          </div>
        </div>`;

    const payload: Record<string, unknown> = {
      from: "GooFly <info@goofly.io>",
      to: [email],
      subject,
      html,
    };
    if (pdfBase64) {
      payload.attachments = [
        { filename: `goofly-report-${typeCode}.pdf`, content: pdfBase64 },
      ];
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    const resendData = await resendRes.json();
    if (!resendRes.ok) {
      console.error("Resend error:", JSON.stringify(resendData));
      return new Response(JSON.stringify({ error: "Failed to send report email" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Send a copy of the report to the GooFly team (best-effort — never fail the
    // user's request if this one bounces).
    const TEAM_EMAIL = Deno.env.get("TEAM_EMAIL") ?? "info@goofly.io";
    try {
      const copyPayload: Record<string, unknown> = {
        from: "GooFly Quiz <info@goofly.io>",
        to: [TEAM_EMAIL],
        subject: `[Quiz Report Copy] ${email} → ${typeCode}`,
        html: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto;">
          <h2 style="color: #ff751f;">New quiz report sent 📬</h2>
          <p><strong>Recipient:</strong> ${escapeHtml(email)}</p>
          <p><strong>Result:</strong> ${typeCode} · ${safeTypeName}</p>
          <p><strong>Ideal buddy:</strong> ${buddyCode} · ${safeBuddyName}</p>
          <p><strong>Language:</strong> ${language}</p>
          <p><strong>Sent at:</strong> ${new Date().toISOString()}</p>
          <p style="color: #5b6470;">The exact PDF report sent to the user is attached.</p>
        </div>`,
      };
      if (pdfBase64) {
        copyPayload.attachments = [
          { filename: `goofly-report-${typeCode}.pdf`, content: pdfBase64 },
        ];
      }
      const copyRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify(copyPayload),
      });
      if (!copyRes.ok) {
        console.error("Team copy failed:", await copyRes.text());
      }
    } catch (copyErr) {
      console.error("Team copy error:", copyErr);
    }

    return new Response(JSON.stringify({ success: true, id: resendData.id }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Error in send-quiz-report:", err);
    return new Response(JSON.stringify({ error: "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
