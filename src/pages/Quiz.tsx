import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, AtSign, Check, Download, Instagram, Loader2, RotateCcw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  QUESTIONS,
  TYPES,
  TYPE_IMAGES,
  BEST_MATCH_REASON,
  EASY_MATCH_REASON,
  computeType,
  type QuizLang,
} from "@/data/quizData";
import { downloadQuizPdf, generateQuizPdfBlob, blobToBase64 } from "@/lib/quizPdf";
import gooflyLogo from "@/assets/goofly-logo.jpeg";

type Screen = "landing" | "quiz" | "result";

const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const track = (event: string, resultType?: string, language?: string) => {
  supabase
    .from("quiz_events")
    .insert({ event, result_type: resultType ?? null, language: language ?? null })
    .then(({ error }) => {
      if (error) console.warn("quiz event tracking failed:", error.message);
    });
};

const Quiz = () => {
  const [lang, setLang] = useState<QuizLang>("zh");
  const [screen, setScreen] = useState<Screen>("landing");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(Array(QUESTIONS.length).fill(null));
  const [direction, setDirection] = useState(1);

  const [email, setEmail] = useState("");
  const [optedIn, setOptedIn] = useState(true);
  const [emailState, setEmailState] = useState<"idle" | "sending" | "done">("idle");
  const [downloading, setDownloading] = useState(false);

  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);

  const resultType = useMemo(
    () => (answers.every((a) => a) ? computeType(answers) : null),
    [answers]
  );
  const result = resultType ? TYPES[resultType] : null;

  // Quiz-specific OG tags + title for nice shared previews
  useEffect(() => {
    document.title = t("你係邊一型旅人？| Goofly 旅遊人格測試", "What kind of traveller are you? | Goofly Quiz");
    const setMeta = (attr: "property" | "name", key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta("property", "og:title", "你係邊一型旅人？| Goofly Travel Personality Test");
    setMeta("property", "og:description", "10 條問題搵出你嘅旅遊人格同最佳旅伴 — 10 questions to find your travel personality and ideal travel buddy.");
    setMeta("property", "og:image", `${window.location.origin}/og-image.png`);
    setMeta("name", "description", "10 條問題搵出你嘅旅遊人格同最佳旅伴 — 10 questions to find your travel personality and ideal travel buddy.");
  }, [lang]);

  const start = () => {
    track("quiz_start", undefined, lang);
    setScreen("quiz");
  };

  const answer = (letter: string) => {
    const next = [...answers];
    next[current] = letter;
    setAnswers(next);
    setDirection(1);
    if (current === QUESTIONS.length - 1) {
      const type = computeType(next);
      track("quiz_complete", type, lang);
      setScreen("result");
    } else {
      setCurrent((c) => c + 1);
    }
  };

  const back = () => {
    if (current === 0) {
      setScreen("landing");
      return;
    }
    setDirection(-1);
    setCurrent((c) => c - 1);
  };

  const retake = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setCurrent(0);
    setEmail("");
    setEmailState("idle");
    setScreen("landing");
  };

  const shareToThreads = async () => {
    if (!resultType || !result) return;
    const url = `${window.location.origin}/quiz`;
    const text = t(
      `我嘅旅遊人格係 ${resultType}「${result.zh_name}」，最佳旅伴係 ${result.match}！你係邊一型旅人？快啲嚟測吓：${url}`,
      `My travel personality is ${resultType} "${result.en_name}" — my ideal travel buddy is ${result.match}! What kind of traveller are you? Take the test: ${url}`
    );
    // Mobile: native share sheet — Threads app appears there directly
    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch {
        /* user cancelled */
      }
      return;
    }
    // Desktop: copy text as a safety net, then open the Threads composer
    try {
      await navigator.clipboard.writeText(text);
      toast.success(
        t("內容已複製！如未有跳轉，去 Threads 貼上就得", "Text copied! If nothing opens, just paste it into Threads")
      );
    } catch {
      /* clipboard unavailable */
    }
    window.open(`https://www.threads.com/intent/post?text=${encodeURIComponent(text)}`, "_blank");
  };

  const submitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!emailRegex.test(trimmed) || !resultType || !result) return;
    setEmailState("sending");

    try {
      const { error } = await supabase.from("quiz_results").insert({
        email: trimmed,
        result_type: resultType,
        match_type: result.match,
        language: lang,
        opted_in: optedIn,
      });
      if (error) throw error;
      track("email_submit", resultType, lang);

      // Best-effort: generate PDF and send report email. Download always works regardless.
      try {
        const pdfBlob = await generateQuizPdfBlob(resultType, lang);
        const pdfBase64 = await blobToBase64(pdfBlob);
        const { error: fnError } = await supabase.functions.invoke("send-quiz-report", {
          body: {
            email: trimmed,
            type_code: resultType,
            type_name: lang === "zh" ? result.zh_name : result.en_name,
            buddy_code: result.match,
            buddy_name: lang === "zh" ? TYPES[result.match].zh_name : TYPES[result.match].en_name,
            language: lang,
            pdf_base64: pdfBase64,
          },
        });
        if (fnError) console.warn("report email failed:", fnError);
      } catch (emailErr) {
        console.warn("report email failed:", emailErr);
      }

      setEmailState("done");
    } catch (err: any) {
      console.error("quiz result save failed:", err);
      toast.error(t("提交失敗，請再試一次", "Something went wrong — please try again"));
      setEmailState("idle");
    }
  };

  const download = async () => {
    if (!resultType) return;
    setDownloading(true);
    try {
      await downloadQuizPdf(resultType, lang);
    } catch (err) {
      console.error("pdf download failed:", err);
      toast.error(t("下載失敗，請再試一次", "Download failed — please try again"));
    }
    setDownloading(false);
  };

  const question = QUESTIONS[current];

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/30 via-background to-background">
      {/* Minimal quiz header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-md mx-auto flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-2">
            {screen === "quiz" && (
              <button
                onClick={back}
                aria-label={t("返回上一題", "Back to previous question")}
                className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
            <img src={gooflyLogo} alt="Goofly" className="h-8 rounded-lg" />
          </div>
          <button
            onClick={() => setLang((l) => (l === "zh" ? "en" : "zh"))}
            className="px-3 py-1.5 rounded-full border border-border text-sm font-bold hover:bg-muted transition-colors"
          >
            {lang === "zh" ? "EN" : "中"}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pb-16">
        <AnimatePresence mode="wait">
          {/* ─── Screen 1: Landing ─── */}
          {screen === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center text-center"
            >
              <img src={gooflyLogo} alt="Goofly logo" className="h-20 rounded-2xl mb-8 shadow-lg" />
              <h1 className="text-4xl font-display font-bold text-foreground leading-tight mb-4">
                {t("你是哪一型旅人？", "What kind of traveller are you?")}
              </h1>
              <p className="text-muted-foreground text-lg mb-10 max-w-xs">
                {t(
                  "10 條問題，60 秒找出你的旅遊人格同最佳旅伴",
                  "10 questions, 60 seconds to find your travel personality and your ideal travel buddy."
                )}
              </p>
              <button
                onClick={start}
                className="w-full max-w-xs py-4 rounded-full bg-primary text-primary-foreground font-display font-bold text-xl btn-bouncy glow-orange"
              >
                {t("開始測驗", "Start")}
              </button>
            </motion.div>
          )}

          {/* ─── Screen 2: Questions ─── */}
          {screen === "quiz" && (
            <motion.div
              key={`q-${current}`}
              initial={{ opacity: 0, x: 60 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 * direction }}
              transition={{ duration: 0.25 }}
              className="min-h-[calc(100vh-3.5rem)] flex flex-col pt-6"
            >
              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex justify-between text-xs font-bold text-muted-foreground mb-2">
                  <span>{current + 1} / {QUESTIONS.length}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${((current + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground leading-snug mb-10">
                {lang === "zh" ? question.zh : question.en}
              </h2>

              <div className="space-y-4 mt-auto pb-8">
                {[question.a, question.b].map((opt) => (
                  <button
                    key={opt.letter}
                    onClick={() => answer(opt.letter)}
                    className="w-full min-h-14 py-4 px-6 rounded-2xl bg-card border-2 border-border text-left font-semibold text-foreground text-base leading-snug transition-all duration-150 hover:border-primary hover:bg-primary/5 active:scale-[0.97]"
                  >
                    {lang === "zh" ? opt.zh : opt.en}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ─── Screen 3: Result + Email capture ─── */}
          {screen === "result" && result && resultType && (
            <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-10">
              {/* Reveal */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.1 }}
                className="text-center mb-8"
              >
                <motion.img
                  src={TYPE_IMAGES[resultType]}
                  alt={`Kiwee as ${lang === "zh" ? result.zh_name : result.en_name}`}
                  initial={{ scale: 0, rotate: -8 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.05 }}
                  className="w-40 h-40 object-contain mx-auto mb-4 drop-shadow-xl"
                />
                <p className="text-sm font-bold text-muted-foreground tracking-widest uppercase mb-2">
                  {t("你嘅旅遊人格係", "Your travel personality is")}
                </p>
                <div className="text-7xl font-display font-bold gradient-text-orange mb-3">
                  {resultType}
                </div>
                <h2 className="text-2xl font-display font-bold text-foreground">
                  {lang === "zh" ? result.zh_name : result.en_name}
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="space-y-6"
              >
                {/* Traits */}
                <div className="flex flex-wrap justify-center gap-2">
                  {(lang === "zh" ? result.zh_traits : result.en_traits).map((tr) => (
                    <span
                      key={tr}
                      className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-bold"
                    >
                      {tr}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <div className="bg-card rounded-2xl border border-border p-5">
                  <p className="text-foreground leading-relaxed">
                    {lang === "zh" ? result.zh_desc : result.en_desc}
                  </p>
                </div>

                {/* Best match */}
                <div className="bg-secondary/30 rounded-2xl border-2 border-secondary p-5 flex items-center gap-4">
                  <img
                    src={TYPE_IMAGES[result.match]}
                    alt={lang === "zh" ? TYPES[result.match].zh_name : TYPES[result.match].en_name}
                    className="w-16 h-16 object-contain shrink-0"
                  />
                  <div>
                    <p className="text-xs font-bold text-muted-foreground tracking-widest uppercase mb-1">
                      {t("最佳旅伴", "Your ideal travel buddy")}
                    </p>
                    <p className="text-xl font-display font-bold text-foreground mb-1">
                      {result.match} · {lang === "zh" ? TYPES[result.match].zh_name : TYPES[result.match].en_name}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {lang === "zh" ? BEST_MATCH_REASON.zh : BEST_MATCH_REASON.en}
                    </p>
                  </div>
                </div>

                {/* Easy match */}
                <div className="bg-card rounded-2xl border border-border p-5 flex items-center gap-4">
                  <img
                    src={TYPE_IMAGES[result.easy]}
                    alt={lang === "zh" ? TYPES[result.easy].zh_name : TYPES[result.easy].en_name}
                    className="w-14 h-14 object-contain shrink-0"
                  />
                  <div>
                    <p className="text-xs font-bold text-muted-foreground tracking-widest uppercase mb-1">
                      {t("合拍旅伴", "Easy-going match")}
                    </p>
                    <p className="text-lg font-display font-bold text-foreground mb-1">
                      {result.easy} · {lang === "zh" ? TYPES[result.easy].zh_name : TYPES[result.easy].en_name}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {lang === "zh" ? EASY_MATCH_REASON.zh : EASY_MATCH_REASON.en}
                    </p>
                  </div>
                </div>

                {/* Share to Threads + retake */}
                <div className="flex gap-3">
                  <button
                    onClick={shareToThreads}
                    className="flex-1 py-3.5 rounded-full bg-foreground text-background font-display font-bold btn-bouncy glow-orange flex items-center justify-center gap-2"
                  >
                    <AtSign className="w-4 h-4" />
                    {t("分享到 Threads", "Share to Threads")}
                  </button>
                  <button
                    onClick={retake}
                    className="py-3.5 px-5 rounded-full border-2 border-border font-display font-bold text-foreground hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    {t("再玩一次", "Retake")}
                  </button>
                </div>

                {/* Instagram follow */}
                <div className="bg-card rounded-2xl border border-border p-5 text-center space-y-3">
                  <p className="font-display font-bold text-foreground">
                    {t("鍾意你嘅結果？", "Love your result?")}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(
                      "Follow 我哋 Instagram，睇更多 sidetrack 靈感同最新消息！",
                      "Follow us on Instagram for more sidetrack inspiration and updates!"
                    )}
                  </p>
                  <a
                    href="https://www.instagram.com/goofly.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-display font-bold btn-bouncy"
                  >
                    <Instagram className="w-4 h-4" />
                    @goofly.io
                  </a>
                </div>

                {/* Email capture */}
                <div className="bg-card rounded-2xl border-2 border-primary/20 p-6 mt-4">
                  {emailState === "done" ? (
                    <div className="text-center space-y-4">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                        <Check className="w-7 h-7 text-primary" />
                      </div>
                      <p className="font-display font-bold text-lg text-foreground">
                        {t("已寄出！請查看你嘅信箱 📮", "Sent! Check your inbox 📮")}
                      </p>
                      <button
                        onClick={download}
                        disabled={downloading}
                        className="w-full py-3 rounded-full border-2 border-primary text-primary font-bold flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors disabled:opacity-50"
                      >
                        {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        {t("下載我嘅報告", "Download my report")}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={submitEmail} className="space-y-4">
                      <div className="text-center">
                        <h3 className="font-display font-bold text-xl text-foreground">
                          {t("想要完整報告？", "Want the full report?")}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {t(
                            "輸入電郵，我哋會寄一份詳細嘅旅遊人格報告畀你",
                            "Enter your email and we'll send you a detailed travel personality report."
                          )}
                        </p>
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t("你嘅電郵", "Your email")}
                        required
                        maxLength={255}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                      />
                      <label className="flex items-start gap-2.5 text-sm text-muted-foreground cursor-pointer">
                        <input
                          type="checkbox"
                          checked={optedIn}
                          onChange={(e) => setOptedIn(e.target.checked)}
                          className="mt-0.5 w-4 h-4 accent-primary"
                        />
                        {t("我願意收到 GooFly 嘅最新消息", "I'd like to receive GooFly updates")}
                      </label>
                      <button
                        type="submit"
                        disabled={emailState === "sending"}
                        className="w-full py-3.5 rounded-full bg-primary text-primary-foreground font-display font-bold btn-bouncy glow-orange flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {emailState === "sending" && <Loader2 className="w-4 h-4 animate-spin" />}
                        {t("寄畀我", "Send it to me")}
                      </button>
                    </form>
                  )}
                </div>

                {/* Download — always available regardless of email status */}
                <button
                  onClick={download}
                  disabled={downloading}
                  className="w-full py-3 rounded-full border-2 border-border text-muted-foreground font-bold flex items-center justify-center gap-2 hover:bg-muted transition-colors disabled:opacity-50"
                >
                  {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  {t("下載我嘅報告 (PDF)", "Download my report (PDF)")}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Quiz;
