import { useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/DropdownMenu"
import {
  IconBoxes,
  IconBulb,
  IconCart,
  IconChart,
  IconChevronDown,
  IconChevronUp,
  IconFile,
  IconPackage,
  IconPanelLeft,
  IconPercent,
  IconTarget,
  IconTruck,
  IconWarehouse,
} from "@/components/icons"
import {
  Sidebar,
  SidebarRail,
  useSidebar,
} from "@/components/layout/SidebarLayout"
import { cn } from "@/lib/utils"

type NavItem = {
  title: string
  icon: React.ComponentType<{ className?: string }>
  isActive?: boolean
}

type NavSection = {
  label: string
  items: NavItem[]
}

const navSections: NavSection[] = [
  {
    label: "Strategy",
    items: [
      { title: "Goals", icon: IconTarget },
      { title: "Opportunity", icon: IconBulb },
      { title: "Insights", icon: IconChart },
    ],
  },
  {
    label: "E-Commerce",
    items: [
      { title: "Products", icon: IconPackage, isActive: true },
      { title: "Warehouse", icon: IconWarehouse },
      { title: "Margin", icon: IconPercent },
      { title: "Inventory", icon: IconBoxes },
      { title: "Supplier", icon: IconTruck },
      { title: "Purchase Orders", icon: IconCart },
      { title: "Reports", icon: IconFile },
    ],
  },
]

const navButtonClass =
  "flex h-9 w-full items-center gap-2 overflow-hidden rounded-lg px-3 text-sm text-sidebar-foreground/90 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"

function NavSectionGroup({ section }: { section: NavSection }) {
  const [open, setOpen] = useState(true)
  const { collapsed } = useSidebar()

  return (
    <div className="px-3 py-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex h-7 w-full items-center px-2 text-[10px] font-semibold tracking-[0.12em] text-muted-foreground uppercase"
      >
        {!collapsed && section.label}
        <IconChevronDown
          className={cn(
            "ml-auto size-3.5 opacity-60 transition-transform",
            open && "rotate-180",
            collapsed && "mx-auto"
          )}
        />
      </button>
      {open && (
        <ul className="mt-0 flex flex-col gap-0">
          {section.items.map((item) => (
            <li key={item.title}>
              <button
                type="button"
                title={collapsed ? item.title : undefined}
                className={cn(
                  navButtonClass,
                  item.isActive &&
                    "bg-sidebar-accent font-medium text-sidebar-accent-foreground shadow-none",
                  collapsed && "justify-center px-2"
                )}
              >
                <item.icon className="size-4 shrink-0 opacity-80" />
                {!collapsed && <span className="truncate">{item.title}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function SidebarBrandHeader() {
  const { toggleSidebar, collapsed } = useSidebar()

  return (
    <div className="border-b border-sidebar-border px-4 py-4">
      <div className="flex items-center justify-between gap-2">
        {!collapsed && (
          <span className="font-heading text-[22px] font-semibold tracking-tight text-sidebar-primary">
            Assistra
          </span>
        )}
        <button
          type="button"
          className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          onClick={toggleSidebar}
        >
          <IconPanelLeft className="size-4" />
          <span className="sr-only">Toggle sidebar</span>
        </button>
      </div>
    </div>
  )
}

function SidebarUserFooter() {
  const { collapsed } = useSidebar()

  return (
    <div className="mt-auto border-t border-sidebar-border p-3">
      <DropdownMenu>
        <DropdownMenuTrigger
          className={cn(
            "flex h-12 w-full items-center gap-2 rounded-lg px-2 text-left transition-colors hover:bg-sidebar-accent",
            collapsed && "justify-center px-0"
          )}
        >
          <img
            src="https://api.dicebear.com/9.x/avataaars/svg?seed=Sumeet"
            alt="user avatar"
            className="size-8 shrink-0 rounded-full border border-border object-cover"
          />
          {!collapsed && (
            <>
              <div className="grid min-w-0 flex-1 text-sm leading-tight">
                <span className="truncate font-medium">user name</span>
                <span className="truncate text-xs text-muted-foreground">
                  Admin
                </span>
              </div>
              <IconChevronUp className="ml-auto size-4 opacity-60" />
            </>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start" className="min-w-56">
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function AppSidebar() {
  return (
    <Sidebar className="border-sidebar-border">
      <SidebarBrandHeader />
      <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-auto py-2">
        {navSections.map((section) => (
          <NavSectionGroup key={section.label} section={section} />
        ))}
      </div>
      <SidebarUserFooter />
      <SidebarRail />
    </Sidebar>
  )
}
