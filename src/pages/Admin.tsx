import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { useSiteContent, useUpdateSiteContent, type SiteContent } from "@/hooks/useSiteContent";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LogOut, Save, Loader2, Users } from "lucide-react";
import BlogAdmin from "@/components/admin/BlogAdmin";


const sectionLabels: Record<string, string> = {
  hero: "🏠 Hero Section",
  early_access: "🔗 Connect. Analyze. Escape.",
  vibe_check: "✨ Vibe Check (5 Senses)",
  thought_bubble: "💭 Thought Bubbles",
  journey: "🗺️ Your Journey",
  side_quest: "🧭 Side Quests",
  auto_vlog: "🎬 Auto Vlog",
  kiwee: "🤖 Kiwee",
  crew: "🔥 Crew / Early Access",
};

const AdminLogin = ({ onLogin }: { onLogin: (email: string, password: string) => Promise<{ error: any }> }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setLoading(true);
    const { error } = await onLogin(email.trim(), password.trim());
    if (error) {
      toast.error(error.message || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-card p-4">
      <Helmet>
        <title>GooFly Admin</title>
        <meta name="description" content="GooFly internal admin dashboard." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card border-2 border-border rounded-3xl p-8 shadow-lg"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-display">🔒 Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2 text-sm">GooFly CMS — Authorized access only</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-foreground block mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
              placeholder="admin@goofly.app"
              required
              maxLength={255}
              autoComplete="email"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground block mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
              placeholder="••••••••"
              required
              maxLength={128}
              autoComplete="current-password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-lg btn-bouncy disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const ContentEditor = ({
  item,
  onSave,
  saving,
}: {
  item: SiteContent;
  onSave: (id: string, en: string, zh: string) => void;
  saving: boolean;
}) => {
  const [en, setEn] = useState(item.content_value_en);
  const [zh, setZh] = useState(item.content_value_zh);
  const isDirty = en !== item.content_value_en || zh !== item.content_value_zh;
  const isImageUrl = item.content_type === "image_url";

  return (
    <div className="bg-background rounded-2xl border border-border p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm font-bold text-foreground">{item.label}</span>
          {isImageUrl && (
            <span className="ml-2 text-xs bg-secondary/15 text-secondary px-2 py-0.5 rounded-full font-semibold">
              Image URL
            </span>
          )}
        </div>
        {isDirty && (
          <button
            onClick={() => onSave(item.id, en, zh)}
            disabled={saving}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
            Save
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-muted-foreground font-semibold block mb-1">
            {isImageUrl ? "Image URL" : "English"}
          </label>
          {isImageUrl ? (
            <input
              type="url"
              value={en}
              onChange={(e) => setEn(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground text-sm focus:border-primary focus:outline-none"
              placeholder="https://..."
              maxLength={2000}
            />
          ) : en.length > 80 ? (
            <textarea
              value={en}
              onChange={(e) => setEn(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground text-sm focus:border-primary focus:outline-none resize-y"
              maxLength={2000}
            />
          ) : (
            <input
              type="text"
              value={en}
              onChange={(e) => setEn(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground text-sm focus:border-primary focus:outline-none"
              maxLength={2000}
            />
          )}
        </div>
        {!isImageUrl && (
          <div>
            <label className="text-xs text-muted-foreground font-semibold block mb-1">繁體中文</label>
            {zh.length > 80 ? (
              <textarea
                value={zh}
                onChange={(e) => setZh(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground text-sm focus:border-primary focus:outline-none resize-y"
                maxLength={2000}
              />
            ) : (
              <input
                type="text"
                value={zh}
                onChange={(e) => setZh(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground text-sm focus:border-primary focus:outline-none"
                maxLength={2000}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { session, isAdmin, loading: authLoading, signIn, signOut } = useAdminAuth();
  const { data: content, isLoading: contentLoading } = useSiteContent();
  const updateMutation = useUpdateSiteContent();

  const { data: signups, isLoading: signupsLoading } = useQuery({
    queryKey: ["waitlist-signups"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("waitlist_signups")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: isAdmin,
  });

  const { data: quizEvents, isLoading: quizEventsLoading } = useQuery({
    queryKey: ["quiz-events"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_events")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: isAdmin,
  });

  const { data: quizResults, isLoading: quizResultsLoading } = useQuery({
    queryKey: ["quiz-results"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_results")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: isAdmin,
  });

  const sourceTagLabels: Record<string, string> = {
    hero: "🏠 Hero",
    early_access: "🚀 Early Access",
    psychology: "💭 Psychology",
    footer: "🔥 Footer",
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) {
    return <AdminLogin onLogin={signIn} />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="text-center bg-card border-2 border-destructive/20 rounded-3xl p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-2">⛔ Access Denied</h1>
          <p className="text-muted-foreground mb-6">Your account does not have admin privileges.</p>
          <button onClick={signOut} className="px-6 py-2 rounded-xl bg-muted text-foreground font-bold">
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const handleSave = (id: string, en: string, zh: string) => {
    updateMutation.mutate(
      { id, content_value_en: en, content_value_zh: zh },
      {
        onSuccess: () => toast.success("Saved!"),
        onError: (err: any) => toast.error(err.message || "Failed to save"),
      }
    );
  };

  // Group content by section
  const sections = new Map<string, SiteContent[]>();
  content?.forEach((item) => {
    const arr = sections.get(item.section) || [];
    arr.push(item);
    sections.set(item.section, arr);
  });

  const sectionOrder = [
    "hero",
    "early_access",
    "vibe_check",
    "thought_bubble",
    "journey",
    "side_quest",
    "auto_vlog",
    "kiwee",
    "crew",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>GooFly Admin</title>
        <meta name="description" content="GooFly internal admin dashboard." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold font-display">✏️ GooFly CMS</h1>
            <p className="text-xs text-muted-foreground">{session.user.email}</p>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted text-foreground font-semibold text-sm hover:bg-muted/80 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-10">
        {/* Waitlist Signups Panel */}
        <div>
          <h2 className="text-lg font-bold font-display mb-4 text-foreground flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            📧 Pre-Registration Signups
            {signups && (
              <span className="text-sm font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">
                {signups.length} total
              </span>
            )}
          </h2>

          {/* Source breakdown */}
          {signups && signups.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {["hero", "early_access", "psychology", "footer"].map((tag) => {
                const count = signups.filter((s) => s.source_tag === tag).length;
                return (
                  <div key={tag} className="bg-card border border-border rounded-2xl p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{count}</div>
                    <div className="text-xs text-muted-foreground font-semibold mt-1">
                      {sourceTagLabels[tag] || tag}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {signupsLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : signups && signups.length > 0 ? (
            <div className="bg-background rounded-2xl border border-border overflow-hidden">
              <div className="max-h-80 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 sticky top-0">
                    <tr>
                      <th className="text-left px-4 py-2 font-semibold text-foreground">Email</th>
                      <th className="text-left px-4 py-2 font-semibold text-foreground">Source</th>
                      <th className="text-left px-4 py-2 font-semibold text-foreground">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {signups.map((s) => (
                      <tr key={s.id} className="border-t border-border">
                        <td className="px-4 py-2.5 text-foreground">{s.email}</td>
                        <td className="px-4 py-2.5">
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">
                            {sourceTagLabels[s.source_tag] || s.source_tag}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground">
                          {new Date(s.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic">No signups yet.</p>
          )}
        </div>

        {/* Quiz Analytics Panel */}
        <div>
          <h2 className="text-lg font-bold font-display mb-4 text-foreground flex items-center gap-2">
            🧭 Travel Personality Quiz
            {quizEvents && (
              <span className="text-sm font-semibold bg-secondary/20 text-foreground px-3 py-1 rounded-full">
                booth analytics
              </span>
            )}
          </h2>

          {quizEventsLoading || quizResultsLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : (
            <>
              {/* Funnel stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: "▶️ Starts", count: quizEvents?.filter((e) => e.event === "quiz_start").length ?? 0 },
                  { label: "🏁 Completions", count: quizEvents?.filter((e) => e.event === "quiz_complete").length ?? 0 },
                  { label: "📧 Emails", count: quizResults?.length ?? 0 },
                ].map((s) => (
                  <div key={s.label} className="bg-card border border-border rounded-2xl p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{s.count}</div>
                    <div className="text-xs text-muted-foreground font-semibold mt-1">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Result type distribution */}
              {quizEvents && quizEvents.filter((e) => e.event === "quiz_complete" && e.result_type).length > 0 && (
                <div className="bg-card border border-border rounded-2xl p-4 mb-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                    Result type distribution
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(
                      quizEvents
                        .filter((e) => e.event === "quiz_complete" && e.result_type)
                        .reduce<Record<string, number>>((acc, e) => {
                          acc[e.result_type!] = (acc[e.result_type!] || 0) + 1;
                          return acc;
                        }, {})
                    )
                      .sort((a, b) => b[1] - a[1])
                      .map(([type, count]) => (
                        <span
                          key={type}
                          className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full font-bold"
                        >
                          {type} · {count}
                        </span>
                      ))}
                  </div>
                </div>
              )}

              {/* Recent quiz results */}
              {quizResults && quizResults.length > 0 ? (
                <div className="bg-background rounded-2xl border border-border overflow-hidden">
                  <div className="max-h-80 overflow-y-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/50 sticky top-0">
                        <tr>
                          <th className="text-left px-4 py-2 font-semibold text-foreground">Email</th>
                          <th className="text-left px-4 py-2 font-semibold text-foreground">Type</th>
                          <th className="text-left px-4 py-2 font-semibold text-foreground">Lang</th>
                          <th className="text-left px-4 py-2 font-semibold text-foreground">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {quizResults.map((r) => (
                          <tr key={r.id} className="border-t border-border">
                            <td className="px-4 py-2.5 text-foreground">{r.email}</td>
                            <td className="px-4 py-2.5">
                              <span className="text-xs bg-secondary/20 text-foreground px-2 py-0.5 rounded-full font-bold">
                                {r.result_type}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-muted-foreground uppercase">{r.language}</td>
                            <td className="px-4 py-2.5 text-muted-foreground">
                              {new Date(r.created_at).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">No quiz submissions yet.</p>
              )}
            </>
          )}
        </div>

        {/* Blog */}
        <BlogAdmin enabled={isAdmin} />

        {/* CMS Content */}

        {contentLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          sectionOrder.map((sectionKey) => {
            const items = sections.get(sectionKey);
            if (!items?.length) return null;
            return (
              <div key={sectionKey}>
                <h2 className="text-lg font-bold font-display mb-4 text-foreground">
                  {sectionLabels[sectionKey] || sectionKey}
                </h2>
                <div className="space-y-3">
                  {items.map((item) => (
                    <ContentEditor
                      key={item.id}
                      item={item}
                      onSave={handleSave}
                      saving={updateMutation.isPending}
                    />
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
