"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
const navigation = [
  {
    href: "/dashboard",
    label: "dashboard",
  },
  {
    href: "/profile",
    label: "profile",
  },
  {
    href: "/settings",
    label: "settings",
  },
  {
    href: "/about",
    label: "about",
  },
] as const;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}
export default function Sidebar({isOpen,onClose,}: SidebarProps) {
  const pathname = usePathname();
  const { t } = useTranslation();
  return (
    <>
      {isOpen && (
        <button className="fixed inset-0 z-40 bg-black/40 md:hidden"aria-label="Close navigation"onClick={onClose}/>
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r p-5 transition-transform duration-200 md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full" }`}
        style={{background: "var(--surface)", borderColor: "var(--border)",}}
      >
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-white"style={{ background: "var(--primary)" }}>
            M
          </div>
          <span className="text-lg font-semibold">Global Preferences</span>
        </div>
        <nav className="flex flex-1 flex-col gap-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} className="flex items-center gap-3 rounded-lg px-3 py-3 transition-colors"
                href={item.href}
                onClick={onClose}
                style={{
                  background: isActive ? "var(--surface-secondary)" : "transparent",
                  color: isActive ? "var(--primary)" : "var(--foreground)",
                }}
              >
                <span className="font-medium">{t(item.label)}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t pt-4 text-sm" style={{borderColor: "var(--border)",color: "var(--muted)", }}>Global Preferences </div>
      </aside>
    </>
  );
}
