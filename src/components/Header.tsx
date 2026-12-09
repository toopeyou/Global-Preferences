"use client";
import { usePathname } from "next/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import { useTranslation } from "@/hooks/useTranslation";
import { Menu } from "lucide-react";

import { useRef } from "react";

interface HeaderProps {
  onMenuClick: () => void;
  menuOpen: boolean;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;


}

const pageTitles = {
  "/dashboard": "dashboard",
  "/profile": "profile",
  "/settings": "settings",
  "/about": "about",
} as const;

export default function Header({ onMenuClick, menuOpen , menuButtonRef, }: HeaderProps) {

  const pathname = usePathname();
  const { theme, setTheme, language, setLanguage } = usePreferences();
  const { t } = useTranslation();
  const pageKey =pageTitles[pathname as keyof typeof pageTitles] ?? "dashboard";

  return (
    <header className="flex h-16 items-center justify-between border-b px-4 md:px-8" style={{ background: "var(--surface)", borderColor: "var(--border)",}}>
      <div className="flex items-center gap-3">
        <button className="rounded-lg p-2 hover:bg-[var(--surface-secondary)] md:hidden"
            ref={menuButtonRef}
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
        >
         <Menu aria-hidden="true" className="h-5 w-5" style={{ color: "var(--foreground)" }}/> 
        </button>
        <h1 className="text-lg font-semibold">{t(pageKey)}</h1>
      </div>

      <div className="flex items-center gap-2">
        <div>
          <label htmlFor="header-theme" className="sr-only">
            {t("theme")}
          </label>
          <select
            id="header-theme"
            value={theme}
            onChange={(event) =>
              setTheme(event.target.value as typeof theme)
            }
          >
            <option value="light">{t("light")}</option>
            <option value="dark">{t("dark")}</option>
            <option value="system">{t("system")}</option>
          </select>
        </div>

        <div>
          <label htmlFor="header-language" className="sr-only">
            {t("language")}
          </label>
          <select
            id="header-language"
            value={language}
            onChange={(event) =>
              setLanguage(event.target.value as typeof language)
            }
          >
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="az">AZ</option>
          </select>
        </div>
      </div>
    </header>
  );
}
