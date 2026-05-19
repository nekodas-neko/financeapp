"use client"
import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { assignTags, createTag } from "@/lib/api"
import type { Transaction, Tag } from "@/lib/types"
import { Plus } from "lucide-react"

const PRESET_COLORS = [
  "#0f766e", "#0284c7", "#7c3aed", "#db2777", "#ea580c",
  "#65a30d", "#d97706", "#64748b",
]

interface TagAssignSheetProps {
  transaction: Transaction | null
  allTags: Tag[]
  onClose: () => void
  onTagsUpdated: () => void
}

export function TagAssignSheet({
  transaction,
  allTags,
  onClose,
  onTagsUpdated,
}: TagAssignSheetProps) {
  const [selected, setSelected] = useState<Set<string>>(
    new Set(transaction?.tags.map((t) => t.id) ?? [])
  )
  const [saving, setSaving] = useState(false)
  const [newTagName, setNewTagName] = useState("")
  const [newTagColor, setNewTagColor] = useState(PRESET_COLORS[0])
  const [creatingTag, setCreatingTag] = useState(false)

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  async function handleSave() {
    if (!transaction) return
    setSaving(true)
    try {
      await assignTags(transaction.id, { tagIds: Array.from(selected) })
      toast.success("Tags updated")
      onTagsUpdated()
      onClose()
    } catch {
      toast.error("Failed to update tags")
    } finally {
      setSaving(false)
    }
  }

  async function handleCreateTag() {
    if (!newTagName.trim()) return
    setCreatingTag(true)
    try {
      const tag = await createTag({ name: newTagName.trim(), color: newTagColor })
      setSelected((prev) => new Set([...prev, tag.id]))
      setNewTagName("")
      toast.success(`Tag "${tag.name}" created`)
      onTagsUpdated()
    } catch {
      toast.error("Failed to create tag")
    } finally {
      setCreatingTag(false)
    }
  }

  return (
    <Sheet open={!!transaction} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="bottom" className="rounded-t-2xl max-h-[85vh] flex flex-col">
        <SheetHeader className="text-left pb-2">
          <SheetTitle className="text-base">
            {transaction?.merchantName ?? transaction?.description}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-2">Tags</p>
            {allTags.length === 0 ? (
              <p className="text-sm text-muted-foreground">No tags yet — create one below.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <button key={tag.id} onClick={() => toggle(tag.id)}>
                    <Badge
                      variant={selected.has(tag.id) ? "default" : "outline"}
                      className="cursor-pointer text-sm px-3 py-1"
                      style={
                        selected.has(tag.id)
                          ? { backgroundColor: tag.color, color: "#fff", borderColor: tag.color }
                          : { borderColor: tag.color, color: tag.color }
                      }
                    >
                      {tag.name}
                    </Badge>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">Create new tag</p>
            <div className="flex gap-2 items-center">
              <Input
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                placeholder="Tag name"
                className="flex-1"
                onKeyDown={(e) => e.key === "Enter" && handleCreateTag()}
              />
              <Button
                size="sm"
                variant="outline"
                onClick={handleCreateTag}
                disabled={creatingTag || !newTagName.trim()}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-2 mt-2 flex-wrap">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  className={`w-6 h-6 rounded-full border-2 transition-transform ${
                    newTagColor === c ? "border-foreground scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: c }}
                  onClick={() => setNewTagColor(c)}
                />
              ))}
            </div>
          </div>
        </div>

        <SheetFooter className="pt-4">
          <Button className="w-full" onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : "Save Tags"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
