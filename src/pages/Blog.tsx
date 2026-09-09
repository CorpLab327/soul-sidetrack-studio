import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LanguageProvider, useLang } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePublishedPosts } from "@/hooks/useBlog";
import { Loader2 } from "lucide-react";

const BlogContent = () => {
  const { t, lang } = useLang();
  const { data: posts, isLoading } = usePublishedPosts();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-12 bg-gradient-to-b from-secondary/15 to-background">
        <div className="container text-center">
          <span className="text-sm font-bold text-secondary tracking-widest uppercase">
            ✍️ {t("The Sidetrack Journal", "偏門日誌")}
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold mt-4">
            {t("Stories from the ", "來自")}
            <span className="gradient-text-orange">{t("sidetrack.", "偏門路線嘅故事。")}</span>
          </h1>
          <p className="text-muted-foreground mt-5 max-w-2xl mx-auto text-lg">
            {t(
              "Hidden spots, slow mornings and travel that actually rests you.",
              "隱世地方、慢慢嘅早晨，同真正令你休息返嘅旅行。"
            )}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          {isLoading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="w-7 h-7 animate-spin text-primary" />
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {posts.map((p, i) => (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 3) * 0.08 }}
                  className="bg-card border-2 border-border rounded-3xl overflow-hidden hover:border-secondary transition-colors"
                >
                  <Link to={`/blog/${p.slug}`}>
                    {p.cover_image_url && (
                      <img
                        src={p.cover_image_url}
                        alt={lang === "en" ? p.title_en : p.title_zh}
                        loading="lazy"
                        className="w-full h-44 object-cover"
                      />
                    )}
                    <div className="p-6">
                      {p.tag && (
                        <span className="text-xs font-bold bg-secondary/20 text-foreground px-3 py-1 rounded-full">
                          {p.tag}
                        </span>
                      )}
                      <h2 className="text-xl font-bold font-display mt-3 mb-2">
                        {lang === "en" ? p.title_en : p.title_zh || p.title_en}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {lang === "en" ? p.excerpt_en : p.excerpt_zh || p.excerpt_en}
                      </p>
                      <span className="inline-block mt-4 text-sm font-bold text-primary">
                        {t("Read more →", "睇全文 →")}
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground italic">
              {t("First stories are on the way. ✈️", "第一批故事就快到。✈️")}
            </p>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

const Blog = () => (
  <LanguageProvider>
    <Helmet>
      <title>GooFly Blog | Hidden Spots & Slow Travel Stories</title>
      <meta
        name="description"
        content="The GooFly Sidetrack Journal: hidden spots, slow travel guides and stories for travellers who value vibes over views."
      />
      <link rel="canonical" href="https://goofly.io/blog" />
      <meta property="og:title" content="GooFly Blog | Hidden Spots & Slow Travel Stories" />
      <meta property="og:description" content="Hidden spots, slow travel guides and stories from the sidetrack." />
      <meta property="og:url" content="https://goofly.io/blog" />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
    <BlogContent />
  </LanguageProvider>
);

export default Blog;
