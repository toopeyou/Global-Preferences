"use client";
import { usePreferences } from "@/hooks/usePreferences";
import { useTranslation } from "@/hooks/useTranslation";
export default function ProfilePage() {
  const { theme, language, layout } = usePreferences();
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{t("profile")}</h2>
      <section className="max-w-xl rounded-xl border p-6"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white"
            style={{ background: "var(--primary)" }}
          >U
          </div>
          <div>
            <h3 className="font-semibold">User</h3>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              user@gmail.com
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <p>{t("theme")}: {t(theme)}</p>
          <p>{t("language")}: {language.toUpperCase()}</p>
          <p>{t("layout")}:: {t(layout)}</p>
        </div>
      </section>
    </div>
  );
}
