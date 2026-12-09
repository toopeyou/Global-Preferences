"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";

const navigation = [
  { href: "/dashboard", label: "dashboard" },
  { href: "/profile", label: "profile" },
  { href: "/settings", label: "settings" },
  { href: "/about", label: "about" },
] as const;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({isOpen, onClose,}: SidebarProps) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const sidebarRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => {setIsMobile(mediaQuery.matches);

     };

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => {
      mediaQuery.removeEventListener("change", updateViewport);
    };
  }, []);

  useEffect(() => {
    if (!isOpen || !isMobile) return;

    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    const links = sidebar.querySelectorAll<HTMLAnchorElement>("a[href]");

    links[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        sidebar.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isMobile, onClose]);

  return (
    <>
      {isOpen && isMobile && (
        <div className="fixed inset-0 z-40 bg-black/40" aria-hidden="true"onClick={onClose} />
      )}

      <aside ref={sidebarRef}  id="main-navigation"
        role={isOpen && isMobile ? "dialog" : undefined}
        aria-modal={isOpen && isMobile ? true : undefined}
        aria-labelledby="sidebar-title"  inert={isMobile && !isOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r p-5 transition-transform duration-200 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-white" style={{ background: "var(--primary)" }}  aria-hidden="true">
            M
          </div>

          <span id="sidebar-title" className="text-lg font-semibold">
            Global Preferences
          </span>
        </div>

        <nav aria-label="Main navigation"  className="flex flex-1 flex-col gap-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link key={item.href} className="flex items-center gap-3 rounded-lg px-3 py-3 transition-colors"
                href={item.href} onClick={onClose} aria-current={isActive ? "page" : undefined}
                style={{
                  background: isActive ? "var(--surface-secondary)"  : "transparent",
                  color: isActive ? "var(--primary)" : "var(--foreground)",
                }}
              >
                <span className="font-medium">
                  {t(item.label)}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t pt-4 text-sm"style={{ borderColor: "var(--border)", color: "var(--muted)", }} >
          Global Preferences
        </div>
      </aside>
    </>
  );
}
