import type { Metadata } from "next";
import "./globals.css";
import { PreferencesProvider } from "@/contexts/PreferencesContext";
import MainLayout from "@/components/MainLayout";

export const metadata: Metadata = {
  title: "Global Preferences",
  description: "Global state management with React Context API",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <PreferencesProvider>
          <MainLayout>{children}</MainLayout>
        </PreferencesProvider>
      </body>
    </html>
  );
}
