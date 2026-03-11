import { useLang } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="border-t border-border py-12">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold gradient-text-orange">Goofly</span>
          <span className="text-xs text-muted-foreground font-mono">高飛</span>
        </div>
        <p className="text-sm text-muted-foreground font-mono">
          {t("© 2026 Goofly. Travel different.", "© 2026 Goofly. 旅行，唔同。")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
