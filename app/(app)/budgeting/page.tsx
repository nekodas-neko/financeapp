"use client"
import { useMemo } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { BudgetCategoryBar } from "@/components/budgeting/BudgetCategoryBar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useTransactions } from "@/lib/hooks/useTransactions"
import { formatCurrency, fromMinorUnits, getMonthBounds } from "@/lib/utils"

export default function BudgetingPage() {
  const { from, to } = getMonthBounds()
  const { transactions, loading, error } = useTransactions({
    from,
    to,
    pageSize: 500,
    sort: "-date",
  })

  const { categories, totalSpend } = useMemo(() => {
    const debits = transactions.filter((tx) => tx.amountMinorUnits < 0)

    const tagMap = new Map<string, { name: string; color: string; amount: number; currency: string }>()

    for (const tx of debits) {
      if (tx.tags.length === 0) {
        const key = "__untagged__"
        const prev = tagMap.get(key)
        tagMap.set(key, {
          name: "Untagged",
          color: "#94a3b8",
          amount: (prev?.amount ?? 0) + tx.amountMinorUnits,
          currency: tx.currency,
        })
      } else {
        for (const tag of tx.tags) {
          const prev = tagMap.get(tag.id)
          tagMap.set(tag.id, {
            name: tag.name,
            color: tag.color,
            amount: (prev?.amount ?? 0) + tx.amountMinorUnits,
            currency: tx.currency,
          })
        }
      }
    }

    const categories = Array.from(tagMap.values())
      .map((c) => ({ ...c, amount: fromMinorUnits(c.amount) }))
      .sort((a, b) => a.amount - b.amount)

    const totalSpend = fromMinorUnits(debits.reduce((sum, tx) => sum + tx.amountMinorUnits, 0))

    return { categories, totalSpend }
  }, [transactions])

  const monthLabel = new Date(from).toLocaleString("en-AU", {
    month: "long",
    year: "numeric",
  })

  return (
    <div className="px-4 pt-6 pb-4 space-y-4">
      <PageHeader title="Budgeting" />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {monthLabel} spending
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-8 w-32" />
          ) : (
            <p className="text-3xl font-bold">
              {formatCurrency(Math.abs(totalSpend))}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">By Category</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading && (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-2 w-full" />
              </div>
            ))
          )}
          {error && (
            <p className="text-sm text-muted-foreground">Failed to load spending data.</p>
          )}
          {!loading && !error && categories.length === 0 && (
            <p className="text-sm text-muted-foreground">No spending this month.</p>
          )}
          {!loading && !error && categories.map((cat) => (
            <BudgetCategoryBar
              key={cat.name}
              name={cat.name}
              color={cat.color}
              amount={cat.amount}
              total={Math.abs(totalSpend)}
              currency={cat.currency}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
