import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { LanguageProvider, useLang } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePost } from "@/hooks/useBlog";
import { Loader2 } from "lucide-react";

const PostContent = () => {
  const { slug } = useParams();
  const { t, lang } = useLang();
  const { data: post, isLoading } = usePost(slug);

  const title = post ? (lang === "en" ? post.title_en : post.title_zh || post.title_en) : "";
  const body = post ? (lang === "en" ? post.body_en : post.body_zh || post.body_en) : "";
  const excerpt = post ? (lang === "en" ? post.excerpt_en : post.excerpt_zh || post.excerpt_en) : "";

  return (
    <div className="min-h-screen bg-background">
      {post && (
        <Helmet>
          <title>{`${post.title_en} | GooFly Blog`}</title>
          <meta name="description" content={post.excerpt_en.slice(0, 155)} />
          <link rel="canonical" href={`https://goofly.io/blog/${post.slug}`} />
          <meta property="og:title" content={`${post.title_en} | GooFly Blog`} />
          <meta property="og:description" content={post.excerpt_en.slice(0, 155)} />
          <meta property="og:type" content="article" />
          <meta name="twitter:card" content="summary_large_image" />
        </Helmet>
      )}
      <Navbar />
      <article className="pt-32 pb-16">
        <div className="container max-w-3xl">
          <Link to="/blog" className="text-sm font-bold text-primary">
            ← {t("All stories", "所有文章")}
          </Link>
          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-7 h-7 animate-spin text-primary" />
            </div>
          ) : post ? (
            <>
              {post.tag && (
                <span className="inline-block mt-6 text-xs font-bold bg-secondary/20 text-foreground px-3 py-1 rounded-full">
                  {post.tag}
                </span>
              )}
              <h1 className="text-3xl sm:text-5xl font-bold mt-4 leading-tight">{title}</h1>
              <p className="text-sm text-muted-foreground mt-3">
                {new Date(post.published_at).toLocaleDateString()}
              </p>
              {post.cover_image_url && (
                <img
                  src={post.cover_image_url}
                  alt={title}
                  className="w-full rounded-3xl mt-8 border-2 border-border object-cover"
                />
              )}
              {excerpt && (
                <p className="text-lg text-foreground/80 mt-8 leading-relaxed font-medium">{excerpt}</p>
              )}
              <div className="mt-6 space-y-5">
                {body.split(/\n\s*\n/).map((para, i) => (
                  <p key={i} className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>
            </>
          ) : (
            <p className="py-20 text-center text-muted-foreground italic">
              {t("This story is not published yet.", "呢篇文章仲未發佈。")}
            </p>
          )}
        </div>
      </article>
      <Footer />
    </div>
  );
};

const BlogPost = () => (
  <LanguageProvider>
    <PostContent />
  </LanguageProvider>
);

export default BlogPost;
