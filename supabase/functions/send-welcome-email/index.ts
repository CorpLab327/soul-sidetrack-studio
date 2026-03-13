import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email } = await req.json();
    if (!email) {
      return new Response(JSON.stringify({ error: "Email is required" }), {
        status: 400,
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
      return new Response(JSON.stringify({ error: "Failed to send welcome email", details: welcomeData }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 2. Send notification to info@goofly.io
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
              <p><strong>Email:</strong> ${email}</p>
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
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
