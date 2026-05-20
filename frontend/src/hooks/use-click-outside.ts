import { useEffect, type RefObject } from "react"

export function useClickOutside(
  refs: RefObject<HTMLElement | null>[],
  handler: () => void,
  enabled = true
) {
  useEffect(() => {
    if (!enabled) return

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      const isInside = refs.some((ref) => ref.current?.contains(target))
      if (!isInside) {
        handler()
      }
    }

    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [refs, handler, enabled])
}
