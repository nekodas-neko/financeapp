"use client"
import { useState, useCallback } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { TransactionFilters } from "@/components/transactions/TransactionFilters"
import { TransactionItem } from "@/components/transactions/TransactionItem"
import { TagAssignSheet } from "@/components/transactions/TagAssignSheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Card } from "@/components/ui/card"
import { useAccounts } from "@/lib/hooks/useAccounts"
import { useTransactions } from "@/lib/hooks/useTransactions"
import { useTags } from "@/lib/hooks/useTags"
import type { Transaction } from "@/lib/types"

const PAGE_SIZE = 50

export default function TransactionsPage() {
  const [filters, setFilters] = useState({ accountId: "", from: "", to: "" })
  const [tagging, setTagging] = useState<Transaction | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const { accounts } = useAccounts()
  const { tags, refresh: refreshTags } = useTags()

  const query = {
    pageSize: PAGE_SIZE,
    sort: "-date",
    ...(filters.accountId && { accountId: filters.accountId }),
    ...(filters.from && { from: filters.from }),
    ...(filters.to && { to: filters.to }),
    _refresh: refreshKey,
  }

  const { transactions, loading, error } = useTransactions(query)

  function handleFiltersChange(newFilters: typeof filters) {
    setFilters(newFilters)
  }

  const handleTagsUpdated = useCallback(() => {
    refreshTags()
    setRefreshKey((k) => k + 1)
  }, [refreshTags])

  return (
    <div className="px-4 pt-6 pb-4">
      <PageHeader title="Transactions" />

      <div className="mb-4">
        <TransactionFilters
          accounts={accounts}
          filters={filters}
          onChange={handleFiltersChange}
        />
      </div>

      {loading && (
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex justify-between items-center py-3 px-1">
              <div className="space-y-1">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <p className="text-sm text-muted-foreground">Failed to load transactions.</p>
      )}

      {!loading && !error && (
        <Card className="overflow-hidden p-0">
          {transactions.length === 0 ? (
            <p className="text-sm text-muted-foreground p-4">No transactions found.</p>
          ) : (
            transactions.map((tx, i) => (
              <TransactionItem
                key={tx.id}
                transaction={tx}
                onTagPress={setTagging}
                isLast={i === transactions.length - 1}
              />
            ))
          )}
        </Card>
      )}

      <TagAssignSheet
        transaction={tagging}
        allTags={tags}
        onClose={() => setTagging(null)}
        onTagsUpdated={handleTagsUpdated}
      />
    </div>
  )
}
