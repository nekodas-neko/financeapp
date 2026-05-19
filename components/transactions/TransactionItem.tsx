import { TagBadge } from "./TagBadge"
import { formatCurrency, formatDate, fromMinorUnits } from "@/lib/utils"
import type { Transaction } from "@/lib/types"
import { Tag } from "lucide-react"

interface TransactionItemProps {
  transaction: Transaction
  onTagPress: (transaction: Transaction) => void
  isLast?: boolean
}

export function TransactionItem({ transaction: tx, onTagPress, isLast }: TransactionItemProps) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 ${!isLast ? "border-b" : ""}`}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium truncate">
          {tx.merchantName ?? tx.description}
        </p>
        <p className="text-xs text-muted-foreground">{formatDate(tx.postedDate)}</p>
        {tx.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {tx.tags.map((tag) => (
              <TagBadge key={tag.id} tag={tag} />
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col items-end shrink-0 gap-1">
        <span
          className={`text-sm font-semibold ${
            tx.amountMinorUnits >= 0 ? "text-emerald-600 dark:text-emerald-400" : ""
          }`}
        >
          {tx.amountMinorUnits >= 0 ? "+" : ""}
          {formatCurrency(fromMinorUnits(tx.amountMinorUnits), tx.currency)}
        </span>
        <button
          onClick={() => onTagPress(tx)}
          className="text-muted-foreground hover:text-foreground"
          aria-label="Manage tags"
        >
          <Tag className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
