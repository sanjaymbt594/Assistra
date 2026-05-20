import type { ReactNode } from "react"

import { AppSidebar } from "@/components/AppSidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/layout/SidebarLayout"

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-[#f5f3ef]">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/60 bg-white/80 px-4 md:hidden">
          <SidebarTrigger />
          <span className="font-heading text-lg font-semibold text-primary">
            Assistra
          </span>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
