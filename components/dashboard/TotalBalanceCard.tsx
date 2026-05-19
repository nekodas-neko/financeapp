"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useAccounts } from "@/lib/hooks/useAccounts"
import { formatCurrency, fromMinorUnits } from "@/lib/utils"

export function TotalBalanceCard() {
  const { accounts, loading, error } = useAccounts()

  const total = accounts.reduce((sum, a) => sum + fromMinorUnits(a.currentBalanceMinorUnits), 0)

  return (
    <Card className="bg-primary text-primary-foreground">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium opacity-80">Total Balance</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-10 w-40 bg-primary-foreground/20" />
        ) : error ? (
          <p className="text-sm opacity-70">Failed to load</p>
        ) : (
          <p className="text-4xl font-bold tracking-tight">{formatCurrency(total)}</p>
        )}
        {!loading && !error && (
          <p className="text-xs opacity-70 mt-1">
            Across {accounts.length} account{accounts.length !== 1 ? "s" : ""}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
