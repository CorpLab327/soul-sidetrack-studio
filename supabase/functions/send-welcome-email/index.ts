import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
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

    // Server-side input validation
    if (!rawEmail || rawEmail.length > 255 || !emailRegex.test(rawEmail)) {
      return new Response(JSON.stringify({ error: "Invalid email" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const email = rawEmail.toLowerCase();

    // Anti-abuse: only send if this address has a recent waitlist signup record.
    // Prevents using this endpoint to spam arbitrary addresses.
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const admin = createClient(SUPABASE_URL, SERVICE_KEY);

    const TEST_EMAIL = "maximillionho1@gmail.com";
    if (email !== TEST_EMAIL) {
      const sinceIso = new Date(Date.now() - 5 * 60 * 1000).toISOString();
      const { data: recent, error: lookupErr } = await admin
        .from("waitlist_signups")
        .select("id, created_at")
        .eq("email", email)
        .gte("created_at", sinceIso)
        .limit(1);

      if (lookupErr) {
        console.error("Lookup error:", lookupErr);
        return new Response(JSON.stringify({ error: "Unable to verify signup" }), {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (!recent || recent.length === 0) {
        return new Response(JSON.stringify({ error: "No recent signup found for this email" }), {
          status: 403,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY not configured");
      return new Response(JSON.stringify({ error: "Email service not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const safeEmail = escapeHtml(email);

    // 1. Send welcome email to the user
    const welcomeRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Goofly <info@goofly.io>",
        to: [email],
        subject: "Welcome to the Crew! 🧡 Your sidetrack adventure starts here.",
        html: `
          <div style="font-family: 'Fredoka', 'Quicksand', Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 24px; background: #fff;">
            <div style="text-align: center; margin-bottom: 24px;">
              <h1 style="color: #ff751f; font-size: 28px; margin: 0;">Welcome to the Crew! 🎉</h1>
            </div>
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.6;">
              Hey there, fellow Sidetracker! 👋
            </p>
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.6;">
              You've just locked in your spot on the <strong style="color: #ff751f;">Goofly</strong> waitlist. 
              Our little tech-hummingbird guide <strong>Kiwee</strong> is already mapping out the most epic hidden gems for you.
            </p>
            <div style="background: #fff8f0; border-radius: 16px; padding: 20px; margin: 24px 0; border-left: 4px solid #ff751f;">
              <p style="color: #2a2f3a; font-size: 15px; margin: 0; line-height: 1.6;">
                <strong>What happens next?</strong><br/>
                We'll hit you up when Goofly is ready to launch. You'll be among the first to decode your vibe and explore cities the way <em>you</em> were meant to. 🗺️
              </p>
            </div>
            <p style="color: #2a2f3a; font-size: 16px; line-height: 1.6;">
              Stay quirky. Stay curious. Stay you. ✨
            </p>
            <p style="color: #89dfed; font-size: 14px; margin-top: 32px; text-align: center;">
              — The Goofly Crew 🛼
            </p>
          </div>
        `,
      }),
    });

    const welcomeData = await welcomeRes.json();
    if (!welcomeRes.ok) {
      console.error("Welcome email error:", JSON.stringify(welcomeData));
      return new Response(JSON.stringify({ error: "Failed to send welcome email" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 2. Send notification to info@goofly.io (HTML-escaped email)
    try {
      const notifyRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Goofly Waitlist <info@goofly.io>",
          to: ["info@goofly.io"],
          subject: `🆕 New Crew Member Registered: ${email}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
              <h2 style="color: #ff751f;">New Crew Member Registered! 🎉</h2>
              <p><strong>Email:</strong> ${safeEmail}</p>
              <p><strong>Time:</strong> ${new Date().toISOString()}</p>
            </div>
          `,
        }),
      });
      const notifyData = await notifyRes.json();
      if (!notifyRes.ok) {
        console.error("Notification email error:", JSON.stringify(notifyData));
      }
    } catch (notifyErr) {
      console.error("Notification email failed:", notifyErr);
    }

    return new Response(JSON.stringify({ success: true, id: welcomeData.id }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Error in send-welcome-email:", err);
    return new Response(JSON.stringify({ error: "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
