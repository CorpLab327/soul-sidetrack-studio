import { useLang } from "@/contexts/LanguageContext";
import gooflyLogo from "@/assets/goofly-logo.jpeg";

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="border-t border-border py-12">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <img src={gooflyLogo} alt="Goofly" className="h-8 rounded-md" />
        <p className="text-sm text-muted-foreground font-mono">
          {t("© 2026 Goofly. Travel different.", "© 2026 Goofly. 旅行，唔同。")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
