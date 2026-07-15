import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export function Sidebar() {
  return (
    <aside className="bg-navy-950 sticky top-0 hidden h-dvh w-[260px] shrink-0 flex-col lg:flex">
      <Link
        href="/"
        className="flex items-center gap-2.5 px-5 py-5 focus-visible:outline-purple-400"
      >
        <Logo />
      </Link>
      <SidebarNav />
      <div className="text-navy-muted border-t border-white/10 px-5 py-4 text-xs">
        Contenus de démonstration — à valider avant usage opérationnel.
      </div>
    </aside>
  );
}
