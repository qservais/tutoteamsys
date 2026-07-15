import type { ReactNode } from "react";

import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <a
        href="#main-content"
        className="sr-only-focusable fixed top-4 left-4 z-50 rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold text-white"
      >
        Aller au contenu principal
      </a>
      <Sidebar />
      <div className="flex min-h-dvh flex-1 flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
