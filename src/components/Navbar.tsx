import { useLang } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";
import gooflyLogo from "@/assets/goofly-logo.jpeg";

const Navbar = () => {
  const { lang, toggle, t } = useLang();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold gradient-text-orange">Goofly</span>
          <span className="text-sm text-muted-foreground font-mono">高飛</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#lab" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
            {t("The Lab", "分析引擎")}
          </a>
          <a href="#challenge" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
            {t("Challenges", "挑戰")}
          </a>
          <a href="#vault" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
            {t("Memory Vault", "記憶庫")}
          </a>
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-sm hover:bg-muted transition-colors"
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
