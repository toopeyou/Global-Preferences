import { useCallback, useMemo } from "react";
import {useAppState,useAppDispatch} from "@/contexts/PreferencesContext";
import type {Theme,Language,Layout} from "@/contexts/preferences-types";

export function usePreferences() {
  const state = useAppState();
  const dispatch = useAppDispatch();

  const setTheme = useCallback(
    (theme: Theme) => {
      dispatch({ type: "SET_THEME", payload: theme });
    },
    [dispatch]
  )
  
  const setLanguage = useCallback(
    (language: Language) => {
      dispatch({ type: "SET_LANGUAGE", payload: language });
    },
    [dispatch]
  );

  const setLayout = useCallback(
    (layout: Layout) => {
      dispatch({ type: "SET_LAYOUT", payload: layout });
    },
    [dispatch]
  );

  const resetPreferences = useCallback(() => {
    dispatch({ type: "RESET_PREFERENCES" });
  }, [dispatch]);

  return useMemo(
    () => ({
      ...state,
      setTheme,
      setLanguage,
      setLayout,
      resetPreferences,
    }),
    [state, setTheme, setLanguage, setLayout, resetPreferences]
  );
}
