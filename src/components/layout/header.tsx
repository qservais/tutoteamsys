import { Suspense } from "react";

import { GlobalSearch } from "@/components/search/global-search";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Logo } from "@/components/layout/logo";

export function Header() {
  return (
    <header className="border-border bg-surface/95 supports-[backdrop-filter]:bg-surface/80 sticky top-0 z-30 flex items-center gap-3 border-b px-4 py-3 backdrop-blur lg:px-8">
      <MobileNav />
      <span className="flex items-center gap-2 lg:hidden">
        <Logo variant="icon" />
        <span className="sr-only">Tutoteamsys</span>
      </span>
      <Suspense fallback={<div className="bg-canvas h-11 w-full max-w-xl rounded-lg" />}>
        <GlobalSearch />
      </Suspense>
    </header>
  );
}
