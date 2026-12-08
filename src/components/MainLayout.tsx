"use client";
import { useState, type ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({children,}: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen" style={{ background: "var(--background)", color: "var(--foreground)",}}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)}/>
      <div className="min-h-screen md:pl-64">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="mx-auto w-full"style={{ maxWidth: "var(--content-width)", padding: "var(--page-padding)",}}>
          {children}
        </main>
      </div>
    </div>
  );
}
