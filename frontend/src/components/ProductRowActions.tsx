import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/DropdownMenu"
import {
  IconBag,
  IconCopy,
  IconGlobe,
  IconMessage,
  IconMore,
  IconPencil,
  IconSettings,
  IconStar,
  IconTrash,
} from "@/components/icons"

interface ProductRowActionsProps {
  productId: number
  productName: string
}

const iconButtonClass =
  "inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export function ProductRowActions({
  productId,
  productName,
}: ProductRowActionsProps) {
  const handleAction = (action: string) => {
    console.log(`${action}:`, { productId, productName })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={iconButtonClass}>
        <IconMore className="size-4" />
        <span className="sr-only">Open actions for {productName}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52">
        <DropdownMenuItem onClick={() => handleAction("edit")}>
          <IconPencil />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          onClick={() => handleAction("delete")}
        >
          <IconTrash />
          Delete
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleAction("copy")}>
          <IconCopy />
          Copy
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleAction("add-post")}>
          <IconGlobe />
          Add Post
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleAction("add-to-shopify")}>
          <IconBag />
          Add To Shopify
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleAction("show-review")}>
          <IconMessage />
          Show Review
          <IconStar className="ml-auto size-3.5 text-amber-400" />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleAction("recalculate-lhs")}>
          <IconSettings />
          Recalculate the LHS
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
