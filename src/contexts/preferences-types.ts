export type Theme = "light" | "dark" | "system";
export type Language = "en" |"ru" | "az";
export type Layout = "comfortable" | "compact" | "wide";

export interface PreferencesState {
  theme: Theme;
  language: Language;
  layout: Layout;
}

export type PreferencesAction =
  |{ type: "SET_THEME"; payload: Theme }
  |{ type: "SET_LANGUAGE"; payload: Language }
  |{ type: "SET_LAYOUT"; payload: Layout }
  |{ type: "RESET_PREFERENCES" }
  |{ type: "LOAD_PREFERENCES"; payload: PreferencesState }
export const DEFAULT_PREFERENCES: PreferencesState = {
  theme: "system",
  language: "en",
  layout: "comfortable",
};