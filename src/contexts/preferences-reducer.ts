import {type PreferencesState,type PreferencesAction,DEFAULT_PREFERENCES} from "./preferences-types";

export function preferencesReducer(state: PreferencesState,action: PreferencesAction): PreferencesState {
  switch (action.type) {
    case "LOAD_PREFERENCES":
      return action.payload;
    case "SET_THEME":
      return { ...state, theme: action.payload };

    case "SET_LANGUAGE":
      return { ...state, language: action.payload };

    case "SET_LAYOUT":
      return { ...state, layout: action.payload };

    case "RESET_PREFERENCES":
      return DEFAULT_PREFERENCES;

    default:
      return state;
  }
}