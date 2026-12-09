"use client";
import { usePreferences } from "@/hooks/usePreferences";
import { useTranslation } from "@/hooks/useTranslation";
import ResetPreferencesButton from "@/components/ResetPreferencesButton";
export default function SettingsPage() {
  const {theme,language,layout,setTheme,setLanguage,setLayout,} = usePreferences();
  const { t } = useTranslation();
  return (
    <div className="max-w-3xl space-y-8">
      <section>
        <h2 className="text-2xl font-bold">{t("preferences")}</h2>
      </section>
      <section className="space-y-5 rounded-xl border p-6" style={{background: "var(--surface)",borderColor: "var(--border)",}}>
        <div>
          <h3 className="font-semibold">{t("appearance")}</h3>
          <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{t("theme")}</p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {(["light", "dark", "system"] as const).map((value) => (
            <button className="rounded-lg border p-3 text-sm font-medium"
                type="button"
                aria-pressed={theme === value}
                onClick={() => setTheme(value)}
                key={value}

                style={{
                  background:theme === value ? "var(--surface-secondary)" : "var(--surface)",
                  borderColor: theme === value ? "var(--primary)" : "var(--border)",
                  color: "var(--foreground)",
                }}
            >
              {t(value)}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-xl border p-6"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div>        
          <label htmlFor="language">
           {t("language")}
          </label>
        </div>
        <select value={language}
          id="language"
          onChange={(event) => setLanguage(event.target.value as typeof language) }
          className="w-full rounded-lg border p-3"
          style={{
            background: "var(--surface)",
            color: "var(--foreground)",
            borderColor: "var(--border)",
          }}
        >
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="az">Azərbaycan dili</option>
        </select>
      </section>

      <section className="space-y-4 rounded-xl border p-6"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div>
          <h3 className="font-semibold">{t("layout")}</h3>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {(["comfortable", "compact", "wide"] as const).map((value) => (
            <button className="rounded-lg border p-3 text-sm font-medium"
              key={value} onClick={() => setLayout(value)}
              aria-pressed={layout === value}
              type="button"
              style={{
                background: layout === value? "var(--surface-secondary)" : "var(--surface)",
                borderColor: layout === value ? "var(--primary)": "var(--border)",
                color: "var(--foreground)",
              }}
            >
              {t(value)}
            </button>
          ))}
        </div>
      </section>

      <ResetPreferencesButton />
    </div>
  );
}
