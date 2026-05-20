import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"

import { IconPanelLeft } from "@/components/icons"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextValue = {
  open: boolean
  collapsed: boolean
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider")
  }
  return context
}

export function SidebarProvider({
  children,
  className,
  defaultOpen = true,
}: {
  children: ReactNode
  className?: string
  defaultOpen?: boolean
}) {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(defaultOpen)
  const [openMobile, setOpenMobile] = useState(false)

  const toggleSidebar = useCallback(() => {
    if (isMobile) {
      setOpenMobile((value) => !value)
    } else {
      setOpen((value) => !value)
    }
  }, [isMobile])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [toggleSidebar])

  const value = useMemo(
    () => ({
      open,
      collapsed: !open,
      openMobile,
      setOpenMobile,
      isMobile,
      toggleSidebar,
    }),
    [open, openMobile, isMobile, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={value}>
      <div
        className={cn("flex min-h-svh w-full", className)}
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
          } as CSSProperties
        }
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

export function Sidebar({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const { collapsed, openMobile, setOpenMobile, isMobile } = useSidebar()

  if (isMobile) {
    return (
      <>
        {openMobile && (
          <button
            type="button"
            aria-label="Close sidebar"
            className="fixed inset-0 z-40 bg-black/10 md:hidden"
            onClick={() => setOpenMobile(false)}
          />
        )}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex h-svh w-[var(--sidebar-width-mobile,18rem)] flex-col bg-sidebar text-sidebar-foreground shadow-lg transition-transform duration-200 md:hidden",
            openMobile ? "translate-x-0" : "-translate-x-full",
            className
          )}
          style={
            { "--sidebar-width-mobile": SIDEBAR_WIDTH_MOBILE } as CSSProperties
          }
        >
          {children}
        </aside>
      </>
    )
  }

  return (
    <>
      <div
        className={cn(
          "hidden shrink-0 transition-[width] duration-200 ease-linear md:block",
          collapsed ? "w-[var(--sidebar-width-icon)]" : "w-[var(--sidebar-width)]"
        )}
        aria-hidden
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-10 hidden h-svh flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-linear md:flex",
          collapsed ? "w-[var(--sidebar-width-icon)]" : "w-[var(--sidebar-width)]",
          className
        )}
      >
        {children}
      </aside>
    </>
  )
}

export function SidebarInset({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <main className={cn("relative flex min-w-0 flex-1 flex-col", className)}>
      {children}
    </main>
  )
}

const iconButtonClass =
  "inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export function SidebarTrigger({ className }: { className?: string }) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      type="button"
      className={cn(iconButtonClass, "size-8", className)}
      onClick={toggleSidebar}
    >
      <IconPanelLeft className="size-4" />
      <span className="sr-only">Toggle sidebar</span>
    </button>
  )
}

export function SidebarRail() {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      type="button"
      aria-label="Toggle sidebar"
      tabIndex={-1}
      title="Toggle sidebar"
      onClick={toggleSidebar}
      className="absolute inset-y-0 -right-4 z-20 hidden w-4 sm:flex"
    />
  )
}
