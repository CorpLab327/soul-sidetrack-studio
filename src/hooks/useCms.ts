import { useSiteContentMap } from "@/hooks/useSiteContent";
import { useLang } from "@/contexts/LanguageContext";

/**
 * Returns a `c` function: c(key, fallbackEn, fallbackZh)
 * If CMS has a value for `key`, use it; otherwise fallback.
 * Respects the current language from LanguageContext.
 */
export const useCms = () => {
  const { contentMap } = useSiteContentMap();
  const { lang } = useLang();

  const c = (key: string, fallbackEn: string, fallbackZh: string): string => {
    const entry = contentMap.get(key);
    if (!entry) return lang === "en" ? fallbackEn : fallbackZh;
    const val = lang === "en" ? entry.content_value_en : entry.content_value_zh;
    return val || (lang === "en" ? fallbackEn : fallbackZh);
  };

  /** Get image URL from CMS. Returns empty string if not set. */
  const img = (key: string): string => {
    const entry = contentMap.get(key);
    return entry?.content_value_en || "";
  };

  return { c, img };
};
