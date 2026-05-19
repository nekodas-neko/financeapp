"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import { formatCurrency, fromMinorUnits } from "@/lib/utils"
import type { BankAccount } from "@/lib/types"

interface AccountCardProps {
  account: BankAccount
  onEdit: (account: BankAccount) => void
}

export function AccountCard({ account, onEdit }: AccountCardProps) {
  return (
    <Card>
      <CardContent className="pt-4 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-semibold truncate">
              {account.customName || account.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">{account.institutionName}</p>
            <Badge variant="secondary" className="mt-1 text-xs">
              {account.accountType}
            </Badge>
          </div>
          <div className="text-right shrink-0">
            <p className="text-lg font-bold">
              {formatCurrency(fromMinorUnits(account.currentBalanceMinorUnits), account.currency)}
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 mt-1 text-xs text-muted-foreground"
              onClick={() => onEdit(account)}
            >
              <Pencil className="h-3 w-3 mr-1" /> Rename
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
