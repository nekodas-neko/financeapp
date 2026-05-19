import { Badge } from "@/components/ui/badge"
import type { Tag } from "@/lib/types"

export function TagBadge({ tag }: { tag: Tag }) {
  return (
    <Badge
      variant="secondary"
      className="text-xs px-1.5 py-0"
      style={{ backgroundColor: tag.color + "33", color: tag.color }}
    >
      {tag.name}
    </Badge>
  )
}
