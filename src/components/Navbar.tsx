import { useLang } from "@/contexts/LanguageContext";
import { Globe, Instagram } from "lucide-react";
import gooflyLogo from "@/assets/goofly-logo.jpeg";

const Navbar = () => {
  const { lang, toggle, t } = useLang();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <a href="/">
            <img src={gooflyLogo} alt="GooFly" className="h-10 rounded-xl" />
          </a>
        </div>
        <div className="flex items-center gap-2.5 sm:gap-5">
          <a href="/features" className="text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
            {t("App", "App")}
          </a>
          <a href="/story" className="text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
            {t("Story", "初衷")}
          </a>
          <a href="/blog" className="text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
            {t("Blog", "日誌")}
          </a>
          <a href="/quiz" className="text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
            {t("Quiz", "測驗")}
          </a>
          <a href="/where-to-travel-quiz" className="text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
            <span className="sm:hidden">{t("Travel", "去邊")}</span>
            <span className="hidden sm:inline">{t("Where To Travel", "去邊好")}</span>
          </a>

          <a
            href="https://www.instagram.com/goofly.io?igsh=MTcxNHBnN2o3a3M2Zg=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Follow us on Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-sm font-semibold hover:bg-muted transition-colors"
          >
            <Globe className="w-4 h-4" />
            {lang === "en" ? "中文" : "EN"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
