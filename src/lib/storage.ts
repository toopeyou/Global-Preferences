import {type PreferencesState,DEFAULT_PREFERENCES,} from "@/contexts/preferences-types";
const STORAGE_KEY = "app-preferences";

export function loadPreferences(): PreferencesState {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_PREFERENCES;
    
    const parsed = JSON.parse(saved)

    return {
      theme: ["light", "dark", "system"].includes(parsed.theme)
        ? parsed.theme
        : DEFAULT_PREFERENCES.theme,

      language: ["en", "ru", "az"].includes(parsed.language)
        ? parsed.language
        : DEFAULT_PREFERENCES.language,

      layout: ["comfortable", "compact", "wide"].includes(parsed.layout)
        ? parsed.layout
        : DEFAULT_PREFERENCES.layout,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(
  preferences: PreferencesState
): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY,JSON.stringify(preferences));
  } catch (error) {
    console.error("Failed to save preferences:", error);
  }
}
