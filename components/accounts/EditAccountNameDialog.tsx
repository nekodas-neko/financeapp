"use client"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { setAccountCustomName } from "@/lib/api"
import type { BankAccount } from "@/lib/types"

interface EditAccountNameDialogProps {
  account: BankAccount | null
  onClose: () => void
  onSaved: () => void
}

export function EditAccountNameDialog({
  account,
  onClose,
  onSaved,
}: EditAccountNameDialogProps) {
  const [name, setName] = useState(account?.customName || account?.name || "")
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    if (!account) return
    setSaving(true)
    try {
      await setAccountCustomName(account.id, { customName: name })
      toast.success("Account name updated")
      onSaved()
      onClose()
    } catch {
      toast.error("Failed to update account name")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={!!account} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Rename Account</DialogTitle>
        </DialogHeader>
        <div className="space-y-2 py-2">
          <Label htmlFor="account-name">Custom Name</Label>
          <Input
            id="account-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={account?.name}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving || !name.trim()}>
            {saving ? "Saving…" : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
