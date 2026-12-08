
import { useCallback } from "react";
import { useAppState } from "@/contexts/PreferencesContext";
import {translations, type TranslationKey,} from "@/lib/translations";

export function useTranslation() {
  const { language } = useAppState()
  const t = useCallback(
    (key: TranslationKey): string => {
      return translations[language][key]
    },
    [language]
  );
  return { t, language };
}
