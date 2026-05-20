import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react"
import { createPortal } from "react-dom"

import { cn } from "@/lib/utils"

type DropdownContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  triggerElement: HTMLButtonElement | null
  setTriggerElement: (element: HTMLButtonElement | null) => void
  menuId: string
}

const DropdownContext = createContext<DropdownContextValue | null>(null)

function useDropdownMenu() {
  const context = useContext(DropdownContext)
  if (!context) {
    throw new Error("Dropdown components must be used within DropdownMenu")
  }
  return context
}

export function DropdownMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [triggerElement, setTriggerElement] = useState<HTMLButtonElement | null>(
    null
  )
  const menuId = useId()

  return (
    <DropdownContext.Provider
      value={{ open, setOpen, triggerElement, setTriggerElement, menuId }}
    >
      <div className="relative inline-flex">{children}</div>
    </DropdownContext.Provider>
  )
}

type DropdownMenuTriggerProps = {
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

export function DropdownMenuTrigger({
  children,
  className,
  onClick,
  ...props
}: DropdownMenuTriggerProps) {
  const { open, setOpen, setTriggerElement, menuId } = useDropdownMenu()

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (!event.defaultPrevented) {
      setOpen(!open)
    }
  }

  const handleRef = useCallback(
    (node: HTMLButtonElement | null) => {
      setTriggerElement(node)
    },
    [setTriggerElement]
  )

  return (
    <button
      ref={handleRef}
      type="button"
      aria-expanded={open}
      aria-haspopup="menu"
      aria-controls={menuId}
      className={className}
      onClick={toggle}
      {...props}
    >
      {children}
    </button>
  )
}

type DropdownMenuContentProps = HTMLAttributes<HTMLDivElement> & {
  align?: "start" | "end" | "center"
  side?: "top" | "bottom"
  sideOffset?: number
}

export function DropdownMenuContent({
  className,
  align = "start",
  side = "bottom",
  sideOffset = 4,
  children,
  ...props
}: DropdownMenuContentProps) {
  const { open, setOpen, triggerElement, menuId } = useDropdownMenu()
  const menuRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ top: 0, left: 0 })

  const updatePosition = useCallback(() => {
    if (!triggerElement) return

    const rect = triggerElement.getBoundingClientRect()
    const menuWidth = menuRef.current?.offsetWidth ?? 0

    let left = rect.left
    if (align === "end") {
      left = rect.right - menuWidth
    } else if (align === "center") {
      left = rect.left + rect.width / 2 - menuWidth / 2
    }

    const top =
      side === "top" ? rect.top - sideOffset : rect.bottom + sideOffset

    setPosition({ top, left })
  }, [align, side, sideOffset, triggerElement])

  useEffect(() => {
    if (!open) return
    updatePosition()
    window.addEventListener("resize", updatePosition)
    window.addEventListener("scroll", updatePosition, true)
    return () => {
      window.removeEventListener("resize", updatePosition)
      window.removeEventListener("scroll", updatePosition, true)
    }
  }, [open, updatePosition])

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: globalThis.MouseEvent) => {
      const target = event.target as Node
      if (menuRef.current?.contains(target)) return
      if (triggerElement?.contains(target)) return
      setOpen(false)
    }

    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [open, setOpen, triggerElement])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open, setOpen])

  if (!open) return null

  return createPortal(
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      className={cn(
        "fixed z-50 min-w-32 overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10",
        className
      )}
      style={{
        top: position.top,
        left: position.left,
        transform: side === "top" ? "translateY(-100%)" : undefined,
      }}
      {...props}
    >
      {children}
    </div>,
    document.body
  )
}

export function DropdownMenuItem({
  className,
  variant = "default",
  onClick,
  children,
  ...props
}: HTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "destructive"
}) {
  const { setOpen } = useDropdownMenu()

  return (
    <button
      type="button"
      role="menuitem"
      className={cn(
        "flex w-full cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-left text-sm outline-none select-none",
        "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        variant === "destructive" &&
          "text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) setOpen(false)
      }}
      {...props}
    >
      {children}
    </button>
  )
}

export function DropdownMenuSeparator({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}
