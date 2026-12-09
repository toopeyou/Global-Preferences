"use client";
import { useTranslation } from "@/hooks/useTranslation";

import { memo } from "react";
import { useAppDispatch } from "@/contexts/PreferencesContext";
function ResetPreferencesButton() {
  const dispatch = useAppDispatch()
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={() => dispatch({ type: "RESET_PREFERENCES" })}
      className="rounded-md border border-[var(--border)] px-4 py-2 text-sm hover:bg-[var(--surface-secondary)] "
    >
      {t("reset")}
    </button>
  )
}

export default memo(ResetPreferencesButton)
