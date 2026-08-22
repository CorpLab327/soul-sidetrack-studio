import { useLang } from "@/contexts/LanguageContext";
import { Globe, Instagram } from "lucide-react";
import gooflyLogo from "@/assets/goofly-logo.jpeg";

const Navbar = () => {
  const { lang, toggle, t } = useLang();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <img src={gooflyLogo} alt="Goofly" className="h-10 rounded-xl" />
        </div>
        <div className="flex items-center gap-5">
          <a href="/quiz" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors hidden sm:block">
            {t("Quiz", "測驗")}
          </a>
          <a href="/where-to-travel-quiz" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors hidden sm:block">
            {t("Where To Travel", "去邊好")}
          </a>
          <a href="#sync" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors hidden sm:block">
            {t("Social Sync", "社交同步")}
          </a>
          <a href="#vibe" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors hidden sm:block">
            {t("Vibe Check", "Vibe Check")}
          </a>
          <a href="#quests" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors hidden sm:block">
            {t("Side Quests", "隱藏任務")}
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
