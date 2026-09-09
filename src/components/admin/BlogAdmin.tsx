import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { useAllPosts, useSavePost, useDeletePost, type BlogPost } from "@/hooks/useBlog";

const emptyPost = {
  slug: "",
  title_en: "",
  title_zh: "",
  excerpt_en: "",
  excerpt_zh: "",
  body_en: "",
  body_zh: "",
  cover_image_url: "",
  tag: "",
  published: false,
};

type Draft = typeof emptyPost & { id?: string };

const field =
  "w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground text-sm focus:border-primary focus:outline-none";

const PostForm = ({ initial, onDone }: { initial: Draft; onDone: () => void }) => {
  const [d, setD] = useState<Draft>(initial);
  const save = useSavePost();
  const del = useDeletePost();
  const set = (k: keyof Draft, v: string | boolean) => setD((p) => ({ ...p, [k]: v }));

  const submit = () => {
    const slug = d.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
    if (!slug || !d.title_en.trim()) {
      toast.error("Slug and English title are required");
      return;
    }
    save.mutate(
      { ...d, slug },
      {
        onSuccess: () => {
          toast.success("Saved!");
          onDone();
        },
        onError: (e: any) => toast.error(e.message || "Failed to save"),
      }
    );
  };

  return (
    <div className="bg-background rounded-2xl border border-border p-4 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input className={field} placeholder="url-slug" value={d.slug} onChange={(e) => set("slug", e.target.value)} maxLength={120} />
        <input className={field} placeholder="Tag (e.g. Hidden Spots)" value={d.tag} onChange={(e) => set("tag", e.target.value)} maxLength={60} />
        <input className={field} placeholder="Cover image URL" value={d.cover_image_url} onChange={(e) => set("cover_image_url", e.target.value)} maxLength={2000} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className={field} placeholder="Title (English)" value={d.title_en} onChange={(e) => set("title_en", e.target.value)} maxLength={200} />
        <input className={field} placeholder="標題（繁體中文）" value={d.title_zh} onChange={(e) => set("title_zh", e.target.value)} maxLength={200} />
        <textarea className={field} rows={2} placeholder="Short summary (English)" value={d.excerpt_en} onChange={(e) => set("excerpt_en", e.target.value)} maxLength={400} />
        <textarea className={field} rows={2} placeholder="簡介（繁體中文）" value={d.excerpt_zh} onChange={(e) => set("excerpt_zh", e.target.value)} maxLength={400} />
        <textarea className={field} rows={8} placeholder="Full text (English)" value={d.body_en} onChange={(e) => set("body_en", e.target.value)} maxLength={20000} />
        <textarea className={field} rows={8} placeholder="全文（繁體中文）" value={d.body_zh} onChange={(e) => set("body_zh", e.target.value)} maxLength={20000} />
      </div>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <input type="checkbox" checked={d.published} onChange={(e) => set("published", e.target.checked)} />
          Published (visible on the site)
        </label>
        <div className="flex items-center gap-2">
          {d.id && (
            <button
              onClick={() => {
                if (confirm("Delete this post?")) {
                  del.mutate(d.id!, { onSuccess: () => { toast.success("Deleted"); onDone(); } });
                }
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-destructive/10 text-destructive text-xs font-bold"
            >
              <Trash2 className="w-3 h-3" /> Delete
            </button>
          )}
          <button onClick={onDone} className="px-3 py-2 rounded-lg bg-muted text-foreground text-xs font-bold">
            Close
          </button>
          <button
            onClick={submit}
            disabled={save.isPending}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold disabled:opacity-50"
          >
            {save.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />} Save
          </button>
        </div>
      </div>
    </div>
  );
};

const BlogAdmin = ({ enabled }: { enabled: boolean }) => {
  const { data: posts, isLoading } = useAllPosts(enabled);
  const [editing, setEditing] = useState<Draft | null>(null);

  return (
    <div>
      <h2 className="text-lg font-bold font-display mb-4 text-foreground flex items-center gap-2">
        ✍️ Blog Posts
        {posts && (
          <span className="text-sm font-semibold bg-secondary/20 text-foreground px-3 py-1 rounded-full">
            {posts.length} total
          </span>
        )}
        <button
          onClick={() => setEditing({ ...emptyPost })}
          className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold"
        >
          <Plus className="w-3 h-3" /> New post
        </button>
      </h2>

      {editing && (
        <div className="mb-4">
          <PostForm initial={editing} onDone={() => setEditing(null)} />
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : posts && posts.length > 0 ? (
        <div className="space-y-2">
          {posts.map((p: BlogPost) => (
            <button
              key={p.id}
              onClick={() => setEditing({ ...p })}
              className="w-full text-left bg-card border border-border rounded-2xl p-4 hover:border-primary transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-bold text-sm text-foreground">{p.title_en || p.slug}</span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    p.published ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {p.published ? "Published" : "Draft"}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">/blog/{p.slug}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground italic">No posts yet.</p>
      )}
    </div>
  );
};

export default BlogAdmin;
