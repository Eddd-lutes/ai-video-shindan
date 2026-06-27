import type * as React from "react";
import { PwaRegister } from "@/components/layout/pwa-register";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <PwaRegister />
      <SidebarNav />
      <main className="mx-auto w-full max-w-[1500px] px-4 pb-28 pt-5 sm:px-6 lg:pl-72 lg:pr-8 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
