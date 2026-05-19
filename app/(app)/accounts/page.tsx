"use client"
import { useState } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { AccountCard } from "@/components/accounts/AccountCard"
import { EditAccountNameDialog } from "@/components/accounts/EditAccountNameDialog"
import { Skeleton } from "@/components/ui/skeleton"
import { useAccounts } from "@/lib/hooks/useAccounts"
import type { BankAccount } from "@/lib/types"

export default function AccountsPage() {
  const { accounts, loading, error, refresh } = useAccounts()
  const [editing, setEditing] = useState<BankAccount | null>(null)

  return (
    <div className="px-4 pt-6 pb-4">
      <PageHeader title="Accounts" />

      {loading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      )}

      {error && (
        <p className="text-sm text-muted-foreground">Failed to load accounts.</p>
      )}

      {!loading && !error && (
        <div className="space-y-3">
          {accounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              onEdit={setEditing}
            />
          ))}
          {accounts.length === 0 && (
            <p className="text-sm text-muted-foreground">No accounts found.</p>
          )}
        </div>
      )}

      <EditAccountNameDialog
        account={editing}
        onClose={() => setEditing(null)}
        onSaved={refresh}
      />
    </div>
  )
}
