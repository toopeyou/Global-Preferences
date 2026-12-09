"use client";

import { useState, useRef, type ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeSidebar = () => {
    setSidebarOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <Sidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <div className="min-h-screen md:pl-64">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          menuOpen={sidebarOpen}
          menuButtonRef={menuButtonRef}
        />

        <main
          id="main-content"
          className="mx-auto w-full"
          style={{
            maxWidth: "var(--content-width)",
            padding: "var(--page-padding)",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
