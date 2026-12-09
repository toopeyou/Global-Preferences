"use client";
import { useTranslation } from "@/hooks/useTranslation";
const stats = [
  {
    title: "users",
    value: "1,284",
    change: "+12.5%",
  },
  {
    title: "seassions",
    value: "8,492",
    change: "+8.2%",
  },
  {
    title: "activity",
    value: "84.6%",
    change: "+4.3%",

  },
] as const;

export default function DashboardPage() {
  const { t } = useTranslation();
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold">{t("welcome")}</h2>
        <p className="mt-2" style={{ color: "var(--muted)" }}>{t("overview")}</p>
      </section>
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" style={{ gap: "var(--card-gap)" }}>
        {stats.map((stat) => (
          <div key={stat.title} className="rounded-xl border p-6"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <p className="text-sm" style={{ color: "var(--muted)" }}> {t(stat.title)}</p>
            <h3 className="mt-3 text-3xl font-bold">{stat.value}</h3>
            <p className="mt-3 text-sm text-green-500">{stat.change}</p>
          </div>
        ))}
      </section>

      <section
        className="rounded-xl border p-6"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <h3 className="text-lg font-semibold">{t("about")}
        </h3>
        <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
         {t("overviewApplication")}
        </p>
      </section>
    </div>
  );
}
