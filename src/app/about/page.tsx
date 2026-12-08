"use client";
import { useTranslation } from "@/hooks/useTranslation";
export default function AboutPage() {
  const { t } = useTranslation();
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{t("about")}</h2>
      <div className="max-w-2xl rounded-xl border p-6"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <h3 className="text-lg font-semibold">Global Preferences</h3>
        <p className="mt-3" style={{ color: "var(--muted)" }}>
          A multi-page application demonstrating global state
          management with React Context API.
        </p>

        <ul className="mt-5 list-inside list-disc space-y-2 text-sm">
          <li>React Context API</li>
          <li>useReducer</li>
          <li>TypeScript</li>
          <li>Next.js App Router</li>
          <li>Tailwind CSS</li>
          <li>LocalStorage persistence</li>
        </ul>
      </div>
    </section>
  );
}
