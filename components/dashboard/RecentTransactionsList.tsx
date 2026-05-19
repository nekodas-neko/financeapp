"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { useTransactions } from "@/lib/hooks/useTransactions"
import { formatCurrency, formatDate, fromMinorUnits } from "@/lib/utils"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function RecentTransactionsList() {
  const { transactions, loading, error } = useTransactions({ pageSize: 8, sort: "-date" })

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Recent Transactions</CardTitle>
          <Link
            href="/transactions"
            className="text-xs text-muted-foreground flex items-center gap-0.5 hover:text-foreground"
          >
            See all <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {loading && (
          <div className="space-y-3 px-6 pb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="space-y-1">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        )}
        {error && (
          <p className="text-sm text-muted-foreground px-6 pb-4">Failed to load transactions.</p>
        )}
        {!loading && !error && transactions.length === 0 && (
          <p className="text-sm text-muted-foreground px-6 pb-4">No transactions yet.</p>
        )}
        {!loading && !error && transactions.map((tx, i) => (
          <div
            key={tx.id}
            className={`flex items-center justify-between px-6 py-3 ${
              i < (transactions.length - 1) ? "border-b" : ""
            }`}
          >
            <div className="min-w-0 flex-1 mr-3">
              <p className="text-sm font-medium truncate">
                {tx.merchantName ?? tx.description}
              </p>
              <p className="text-xs text-muted-foreground">{formatDate(tx.postedDate)}</p>
              {tx.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {tx.tags.map((tag) => (
                    <Badge
                      key={tag.id}
                      variant="secondary"
                      className="text-xs px-1.5 py-0"
                      style={{ backgroundColor: tag.color + "33", color: tag.color }}
                    >
                      {tag.name}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            <span
              className={`text-sm font-semibold shrink-0 ${
                tx.amountMinorUnits >= 0 ? "text-emerald-600 dark:text-emerald-400" : ""
              }`}
            >
              {tx.amountMinorUnits >= 0 ? "+" : ""}
              {formatCurrency(fromMinorUnits(tx.amountMinorUnits), tx.currency)}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
