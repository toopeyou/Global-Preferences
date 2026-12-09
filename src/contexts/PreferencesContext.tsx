"use client";
import {createContext,useContext, useEffect,
  useReducer,useState,
  useCallback,
  type ReactNode,
} from "react";

import {type PreferencesState,type PreferencesAction,DEFAULT_PREFERENCES} from "./preferences-types";
import { preferencesReducer } from "./preferences-reducer";
import { loadPreferences, savePreferences } from "@/lib/storage";

const StateContext = createContext<PreferencesState | null>(null);

const DispatchContext = createContext<
  React.Dispatch<PreferencesAction> | null
>(null);

interface PreferencesProviderProps {
  children: ReactNode;
}

export function PreferencesProvider({children,}: PreferencesProviderProps) {
  const [state, dispatch] = useReducer(
    preferencesReducer,
    DEFAULT_PREFERENCES
  );

  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const savedPreferences = loadPreferences();
    dispatch({
      type: "LOAD_PREFERENCES",
      payload: savedPreferences,
    });
    setIsHydrated(true);
  }, []);

  const applyPreferences = useCallback((preferences: PreferencesState) => {
      const root = document.documentElement;
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

      const isDark = preferences.theme === "dark" ||
      (preferences.theme === "system" && prefersDark);

      root.classList.add("theme-transition");
      root.classList.toggle("dark", isDark);
      root.dataset.theme = preferences.theme;

      root.dataset.layout = preferences.layout;
      root.lang = preferences.language;
    },
    []
  );

  useEffect(() => {
    if (!isHydrated) return;
    savePreferences(state);
  }, [state, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    applyPreferences(state);
  }, [state, isHydrated, applyPreferences]);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleChange = () => {
      if (state.theme === "system") {
        applyPreferences(state);
      }
    };

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, [state, applyPreferences]);

  if (!isHydrated) return null;
    
  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

export function useAppState(): PreferencesState {
  const context = useContext(StateContext);
  if (context === null) throw new Error("useAppState must be used within PreferencesProvider" );
  return context;
}

export function useAppDispatch(): React.Dispatch<PreferencesAction> {
  const context = useContext(DispatchContext);
  if (context === null)  throw new Error("useAppDispatch must be used within PreferencesProvider");
  return context
}
