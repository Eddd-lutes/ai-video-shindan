"use client";

import {
  Boxes,
  CircleHelp,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { label: "AI診断", href: "/", icon: Sparkles }
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-white/10 bg-black/20 p-5 backdrop-blur-2xl lg:block">
        <Link href="/" className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-white/[.06]">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[.08]">
            <Boxes className="h-5 w-5 text-accent" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">Rariru AI 診断</p>
            <p className="truncate text-xs text-muted-foreground">ムダ課金防止</p>
          </div>
        </Link>

        <nav className="mt-8 space-y-1">
          {items.map((item) => {
            const active = pathname === item.href || pathname === "/diagnosis";
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground transition",
                  active ? "bg-white/[.09] text-white shadow-line" : "hover:bg-white/[.055] hover:text-white"
                )}
              >
                <Icon className={cn("h-4 w-4", active ? "text-accent" : "text-muted-foreground")} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/10 bg-white/[.05] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-white">
            <CircleHelp className="h-4 w-4 text-gold" />
            30秒で診断
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            予算・本数・用途から、今月契約すべきAI動画ツールだけに絞ります。
          </p>
        </div>
      </aside>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/70 px-2 py-2 backdrop-blur-2xl lg:hidden">
        <div className="mx-auto flex max-w-xl gap-1 overflow-x-auto no-scrollbar">
          {items.map((item) => {
            const active = pathname === item.href || pathname === "/diagnosis";
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-14 min-w-[72px] flex-col items-center justify-center rounded-lg text-[11px] transition",
                  active ? "bg-white/[.1] text-white" : "text-muted-foreground"
                )}
              >
                <Icon className={cn("mb-1 h-4 w-4", active ? "text-accent" : "text-muted-foreground")} />
                <span className="max-w-full truncate px-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
