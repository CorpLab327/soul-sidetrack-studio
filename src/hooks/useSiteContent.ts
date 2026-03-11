import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type SiteContent = {
  id: string;
  content_key: string;
  content_value_en: string;
  content_value_zh: string;
  content_type: string;
  section: string;
  label: string;
  sort_order: number;
  updated_at: string;
};

export const useSiteContent = () => {
  return useQuery({
    queryKey: ["site-content"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("*")
        .order("sort_order");
      if (error) throw error;
      return data as SiteContent[];
    },
    staleTime: 1000 * 60 * 5, // 5 min cache
  });
};

export const useSiteContentMap = () => {
  const { data, isLoading } = useSiteContent();
  const map = new Map<string, SiteContent>();
  data?.forEach((item) => map.set(item.content_key, item));
  return { contentMap: map, isLoading };
};

/** Get a CMS value with fallback to hardcoded default */
export const useCmsText = () => {
  const { contentMap } = useSiteContentMap();
  return (key: string, fallbackEn: string, fallbackZh: string, lang: "en" | "zh") => {
    const entry = contentMap.get(key);
    if (!entry) return lang === "en" ? fallbackEn : fallbackZh;
    const val = lang === "en" ? entry.content_value_en : entry.content_value_zh;
    return val || (lang === "en" ? fallbackEn : fallbackZh);
  };
};

export const useUpdateSiteContent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      content_value_en,
      content_value_zh,
    }: {
      id: string;
      content_value_en: string;
      content_value_zh: string;
    }) => {
      const { error } = await supabase
        .from("site_content")
        .update({ content_value_en, content_value_zh })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-content"] });
    },
  });
};
